import { reddit, redis } from '@devvit/web/server';
import type { PendingSubmission } from '../../shared/api';

const QUEUE_KEY = 'guilty:submissions:queue';
const DATA_KEY = 'guilty:submissions:data';
const PENDING_AUTHOR_KEY = 'guilty:submissions:pendingByAuthor';
const SCHEDULE_KEY = 'guilty:cases:schedule';
const LAST_SCHEDULED_DAY_KEY = 'guilty:cases:lastScheduledDay';

export type ScheduledCase = {
  facts: string;
  plaintiff: string;
  defense: string;
  author: string;
};

export async function hasPendingSubmission(author: string): Promise<boolean> {
  return Boolean(await redis.hGet(PENDING_AUTHOR_KEY, author));
}

export async function queueSubmission(submission: {
  facts: string;
  plaintiff: string;
  defense: string;
  author: string;
}): Promise<void> {
  const submittedAt = Date.now();
  const id = `${submittedAt}-${submission.author}`;
  const stored: PendingSubmission = { ...submission, id, submittedAt };

  await redis.hSet(DATA_KEY, { [id]: JSON.stringify(stored) });
  await redis.zAdd(QUEUE_KEY, { member: id, score: submittedAt });
  await redis.hSet(PENDING_AUTHOR_KEY, { [submission.author]: id });
}

export async function getPendingSubmissions(limit = 20): Promise<PendingSubmission[]> {
  const entries = await redis.zRange(QUEUE_KEY, 0, limit - 1);
  if (entries.length === 0) return [];

  const raws = await redis.hMGet(
    DATA_KEY,
    entries.map((entry) => entry.member)
  );

  const result: PendingSubmission[] = [];
  for (const raw of raws) {
    if (!raw) continue;
    result.push(JSON.parse(raw) as PendingSubmission);
  }
  return result;
}

export async function rejectSubmission(id: string): Promise<void> {
  const raw = await redis.hGet(DATA_KEY, id);
  await redis.zRem(QUEUE_KEY, [id]);
  await redis.hDel(DATA_KEY, [id]);
  if (raw) {
    const submission = JSON.parse(raw) as PendingSubmission;
    await redis.hDel(PENDING_AUTHOR_KEY, [submission.author]);
  }
}

/** Approves the case and schedules it on the next free day in the rotation. */
export async function approveSubmission(id: string, currentDayIndex: number): Promise<number> {
  const raw = await redis.hGet(DATA_KEY, id);
  if (!raw) throw new Error('Submission not found');
  const submission = JSON.parse(raw) as PendingSubmission;

  await redis.zRem(QUEUE_KEY, [id]);
  await redis.hDel(PENDING_AUTHOR_KEY, [submission.author]);

  const lastScheduledRaw = await redis.get(LAST_SCHEDULED_DAY_KEY);
  const lastScheduledDay = lastScheduledRaw ? parseInt(lastScheduledRaw, 10) : currentDayIndex;
  const scheduledDay = Math.max(lastScheduledDay + 1, currentDayIndex + 1);

  await redis.hSet(SCHEDULE_KEY, { [String(scheduledDay)]: id });
  await redis.set(LAST_SCHEDULED_DAY_KEY, String(scheduledDay));

  return scheduledDay;
}

export async function getScheduledCase(dayIndex: number): Promise<ScheduledCase | null> {
  const id = await redis.hGet(SCHEDULE_KEY, String(dayIndex));
  if (!id) return null;

  const raw = await redis.hGet(DATA_KEY, id);
  if (!raw) return null;

  const submission = JSON.parse(raw) as PendingSubmission;
  return {
    facts: submission.facts,
    plaintiff: submission.plaintiff,
    defense: submission.defense,
    author: submission.author,
  };
}

export async function isModerator(username: string, subredditName: string): Promise<boolean> {
  try {
    const moderators = await reddit
      .getModerators({ subredditName, username })
      .all();
    return moderators.some((mod) => mod.username === username);
  } catch (error) {
    console.error('Failed to check moderator status:', error);
    return false;
  }
}
