import { Hono } from 'hono';
import { context, redis, reddit } from '@devvit/web/server';
import { getCaseForDay, getDayIndex, localizeCase } from '../../shared/cases';
import { toLocale, type Locale } from '../../shared/i18n';
import { getJudgeStats, getStreakLeaderboard, recordAgreement, recordVote } from '../core/judge';
import {
  approveSubmission,
  getPendingSubmissions,
  getScheduledCase,
  hasPendingSubmission,
  isModerator,
  queueSubmission,
  rejectSubmission,
} from '../core/submissions';
import { ruledAsText, ruledLikeText, verdictLabel } from '../../shared/verdictStrings';
import type {
  CaseResponse,
  CaseSubmissionRequest,
  CaseSubmissionResponse,
  CommentRequest,
  CommentResponse,
  PendingSubmissionsResponse,
  StreakLeaderboardResponse,
  SubmissionDecisionRequest,
  SubmissionDecisionResponse,
  Verdict,
  VerdictRequest,
  VerdictResult,
} from '../../shared/api';

type ErrorResponse = {
  status: 'error';
  message: string;
};

export const api = new Hono();

const votesKey = (dayIndex: number) => `guilty:votes:${dayIndex}`;
const votersKey = (dayIndex: number) => `guilty:voters:${dayIndex}`;
const commentedKey = (dayIndex: number) => `guilty:commented:${dayIndex}`;

async function getResult(dayIndex: number): Promise<VerdictResult | null> {
  const counts = await redis.hGetAll(votesKey(dayIndex));
  const guilty = parseInt(counts['guilty'] ?? '0', 10);
  const notGuilty = parseInt(counts['not_guilty'] ?? '0', 10);
  const totalVotes = guilty + notGuilty;
  if (totalVotes === 0) return null;
  return {
    guiltyPercent: Math.round((guilty / totalVotes) * 100),
    notGuiltyPercent: Math.round((notGuilty / totalVotes) * 100),
    totalVotes,
  };
}

async function buildCaseResponse(
  dayIndex: number,
  username: string,
  userVerdict: Verdict | null,
  locale: Locale
): Promise<CaseResponse> {
  const scheduledCase = await getScheduledCase(dayIndex);
  const dayCase = scheduledCase ?? localizeCase(getCaseForDay(dayIndex), locale);
  const result = userVerdict ? await getResult(dayIndex) : null;
  const stats = await getJudgeStats(username);
  const commentPosted = userVerdict
    ? Boolean(await redis.hGet(commentedKey(dayIndex), username))
    : false;
  const moderator = context.subredditName
    ? await isModerator(username, context.subredditName)
    : false;

  return {
    type: 'case',
    dayIndex,
    caseNumber: dayIndex + 1,
    facts: dayCase.facts,
    plaintiff: dayCase.plaintiff,
    defense: dayCase.defense,
    communityAuthor: scheduledCase ? scheduledCase.author : null,
    username,
    userVerdict,
    result,
    stats,
    commentPosted,
    isModerator: moderator,
  };
}

async function getEffectiveDayIndex(): Promise<number> {
  const offset = await redis.get('guilty:dayOffset');
  return getDayIndex() + (offset ? parseInt(offset, 10) : 0);
}

api.get('/case/today', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required but missing from context' },
      400
    );
  }

  try {
    const locale = toLocale(c.req.query('locale'));
    const dayIndex = await getEffectiveDayIndex();
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';
    const userVerdict = (await redis.hGet(votersKey(dayIndex), username)) as
      | Verdict
      | undefined;

    return c.json<CaseResponse>(
      await buildCaseResponse(dayIndex, username, userVerdict ?? null, locale)
    );
  } catch (error) {
    console.error(`API case/today Error for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      { status: 'error', message: "Failed to load today's case" },
      400
    );
  }
});

api.post('/case/verdict', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required' },
      400
    );
  }

  const { verdict, locale: localeInput } = await c.req.json<VerdictRequest>();
  if (verdict !== 'guilty' && verdict !== 'not_guilty') {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Invalid verdict' },
      400
    );
  }

  try {
    const locale = toLocale(localeInput);
    const dayIndex = await getEffectiveDayIndex();
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';

    const previousVerdict = (await redis.hGet(
      votersKey(dayIndex),
      username
    )) as Verdict | undefined;

    if (previousVerdict !== verdict) {
      if (previousVerdict) {
        await redis.hIncrBy(votesKey(dayIndex), previousVerdict, -1);
      }
      await redis.hIncrBy(votesKey(dayIndex), verdict, 1);
      await redis.hSet(votersKey(dayIndex), { [username]: verdict });
      await recordVote(username, dayIndex, verdict, previousVerdict !== undefined);
    }

    const result = await getResult(dayIndex);
    if (result && previousVerdict === undefined) {
      const majority: Verdict =
        result.guiltyPercent >= result.notGuiltyPercent ? 'guilty' : 'not_guilty';
      await recordAgreement(username, verdict === majority);
    }

    return c.json<CaseResponse>(await buildCaseResponse(dayIndex, username, verdict, locale));
  } catch (error) {
    console.error(`API case/verdict Error for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Failed to record verdict' },
      400
    );
  }
});

api.post('/case/comment', async (c) => {
  const { postId, subredditName } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'postId is required' },
      400
    );
  }

  const { reason, locale: localeInput } = await c.req.json<CommentRequest>();
  const trimmedReason = reason.trim().slice(0, 2000);
  if (!trimmedReason) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Reason is required' },
      400
    );
  }

  try {
    const locale = toLocale(localeInput);
    const dayIndex = await getEffectiveDayIndex();
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';
    const userVerdict = (await redis.hGet(votersKey(dayIndex), username)) as
      | Verdict
      | undefined;

    if (!userVerdict) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'Vote before commenting' },
        400
      );
    }

    const result = await getResult(dayIndex);
    const agreementPercent = result
      ? userVerdict === 'guilty'
        ? result.guiltyPercent
        : result.notGuiltyPercent
      : 0;

    const commentBody = `⚖️ **${verdictLabel(userVerdict, locale)}** · ${ruledLikeText(locale, agreementPercent)}\n\n${trimmedReason}`;

    let postedAsUser = true;
    try {
      await reddit.submitComment({ id: postId, text: commentBody, runAs: 'USER' });
    } catch (userCommentError) {
      console.error('Falling back to APP comment:', userCommentError);
      postedAsUser = false;
      await reddit.submitComment({
        id: postId,
        text: `${ruledAsText(locale, username, verdictLabel(userVerdict, locale), agreementPercent)}\n\n${trimmedReason}`,
        runAs: 'APP',
      });
    }

    if (subredditName) {
      try {
        await reddit.setUserFlair({
          subredditName,
          username,
          text: verdictLabel(userVerdict, locale),
          cssClass: userVerdict === 'guilty' ? 'guilty-flair' : 'not-guilty-flair',
        });
      } catch (flairError) {
        console.error('Failed to set user flair:', flairError);
      }
    }

    await redis.hSet(commentedKey(dayIndex), { [username]: '1' });

    return c.json<CommentResponse>({ type: 'comment', posted: true, postedAsUser });
  } catch (error) {
    console.error(`API case/comment Error for post ${postId}:`, error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Failed to post comment' },
      400
    );
  }
});

api.get('/leaderboard/streak', async (c) => {
  try {
    const entries = await getStreakLeaderboard();
    return c.json<StreakLeaderboardResponse>({ type: 'leaderboard', entries });
  } catch (error) {
    console.error('API leaderboard/streak Error:', error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Failed to load leaderboard' },
      400
    );
  }
});

const MAX_FIELD_LENGTH = 500;

api.post('/case/submit', async (c) => {
  const { facts, plaintiff, defense } = await c.req.json<CaseSubmissionRequest>();
  const trimmedFacts = facts.trim().slice(0, MAX_FIELD_LENGTH);
  const trimmedPlaintiff = plaintiff.trim().slice(0, MAX_FIELD_LENGTH);
  const trimmedDefense = defense.trim().slice(0, MAX_FIELD_LENGTH);

  if (!trimmedFacts || !trimmedPlaintiff || !trimmedDefense) {
    return c.json<ErrorResponse>(
      { status: 'error', message: 'All three fields are required' },
      400
    );
  }

  try {
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';

    if (await hasPendingSubmission(username)) {
      return c.json<CaseSubmissionResponse>({ type: 'submission', status: 'already_pending' });
    }

    await queueSubmission({
      facts: trimmedFacts,
      plaintiff: trimmedPlaintiff,
      defense: trimmedDefense,
      author: username,
    });

    return c.json<CaseSubmissionResponse>({ type: 'submission', status: 'queued' });
  } catch (error) {
    console.error('API case/submit Error:', error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Could not submit the case' },
      400
    );
  }
});

api.get('/submissions/pending', async (c) => {
  const { subredditName } = context;
  try {
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';
    if (!subredditName || !(await isModerator(username, subredditName))) {
      return c.json<ErrorResponse>({ status: 'error', message: 'Forbidden' }, 403);
    }

    const pending = await getPendingSubmissions();
    return c.json<PendingSubmissionsResponse>({ type: 'submissions', pending });
  } catch (error) {
    console.error('API submissions/pending Error:', error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Failed to load pending submissions' },
      400
    );
  }
});

api.post('/submissions/decide', async (c) => {
  const { subredditName } = context;
  const { id, decision } = await c.req.json<SubmissionDecisionRequest>();

  if (decision !== 'approve' && decision !== 'reject') {
    return c.json<ErrorResponse>({ status: 'error', message: 'Invalid decision' }, 400);
  }

  try {
    const username = (await reddit.getCurrentUsername()) ?? 'anonymous';
    if (!subredditName || !(await isModerator(username, subredditName))) {
      return c.json<ErrorResponse>({ status: 'error', message: 'Forbidden' }, 403);
    }

    let scheduledCaseNumber: number | null = null;
    if (decision === 'approve') {
      const dayIndex = await getEffectiveDayIndex();
      const scheduledDay = await approveSubmission(id, dayIndex);
      scheduledCaseNumber = scheduledDay + 1;
    } else {
      await rejectSubmission(id);
    }

    return c.json<SubmissionDecisionResponse>({
      type: 'decision',
      decision,
      scheduledCaseNumber,
    });
  } catch (error) {
    console.error('API submissions/decide Error:', error);
    return c.json<ErrorResponse>(
      { status: 'error', message: 'Failed to apply decision' },
      400
    );
  }
});
