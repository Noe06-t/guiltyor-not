import { Hono } from 'hono';
import { context, redis, reddit } from '@devvit/web/server';
import type { T3 } from '@devvit/shared-types/tid.js';
import { getCaseForDay, getDayIndex } from '../../shared/cases';

export const scheduler = new Hono();

const votesKey = (dayIndex: number) => `guilty:votes:${dayIndex}`;

/**
 * Publishes a recap post for the case that just ended (the community's
 * final verdict, the day's best argument). Returns a message describing
 * what happened, for display in a moderator toast.
 */
export async function publishDailyResults(): Promise<string> {
  const trackedPostId = await redis.get('guilty:trackedPost');
  const subredditName = context.subredditName;
  if (!trackedPostId || !subredditName) {
    return 'No tracked post yet.';
  }

  const dayIndex = getDayIndex() - 1;
  if (dayIndex < 0) {
    return 'No previous day to recap yet.';
  }

  const counts = await redis.hGetAll(votesKey(dayIndex));
  const guilty = parseInt(counts['guilty'] ?? '0', 10);
  const notGuilty = parseInt(counts['not_guilty'] ?? '0', 10);
  const total = guilty + notGuilty;
  if (total === 0) {
    return `No votes recorded for case #${dayIndex + 1}.`;
  }

  const guiltyPercent = Math.round((guilty / total) * 100);
  const notGuiltyPercent = 100 - guiltyPercent;
  const dayCase = getCaseForDay(dayIndex);

  let bestArgument = '';
  try {
    const topComments = await reddit
      .getComments({ postId: trackedPostId as T3, sort: 'top', limit: 5, pageSize: 5 })
      .all();
    const top = topComments[0];
    if (top && top.body) {
      await redis.hIncrBy('guilty:bestArgument', top.authorName, 1);
      bestArgument = `\n\n**⚖️ Best argument of the day: u/${top.authorName}**\n\n> ${top.body}`;
    }
  } catch (error) {
    console.error('Failed to read top comment:', error);
  }

  const title = `Case #${dayIndex + 1} — the verdict is in`;
  const body =
    `${dayCase.facts}\n\n` +
    `**Community verdict: Guilty ${guiltyPercent}% · Not guilty ${notGuiltyPercent}% (${total} judges)**` +
    bestArgument +
    `\n\nJoin today's case to render your verdict!`;

  await reddit.submitPost({ subredditName, title, text: body });

  return `Recap published for case #${dayIndex + 1} (${guiltyPercent}% guilty).`;
}

/** Runs automatically once a day, shortly after midnight UTC. */
scheduler.post('/daily-results', async (c) => {
  try {
    const message = await publishDailyResults();
    return c.json({ status: 'success', message }, 200);
  } catch (error) {
    console.error('Error publishing daily results:', error);
    return c.json({ status: 'error', message: 'Failed to publish daily results' }, 400);
  }
});
