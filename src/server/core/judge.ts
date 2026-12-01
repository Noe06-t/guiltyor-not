import { redis } from '@devvit/web/server';
import type { JudgeProfile, JudgeStats, StreakLeaderboardEntry, Verdict } from '../../shared/api';

const userKey = (username: string) => `guilty:user:${username}`;
const STREAK_LEADERBOARD_KEY = 'guilty:leaderboard:bestStreak';

export async function recordVote(
  username: string,
  dayIndex: number,
  verdict: Verdict,
  wasChange: boolean
): Promise<void> {
  const key = userKey(username);
  const current = await redis.hGetAll(key);
  const lastDay = current['lastDay'] !== undefined ? parseInt(current['lastDay'], 10) : null;

  if (!wasChange) {
    const streak = lastDay === dayIndex - 1 ? parseInt(current['streak'] ?? '0', 10) + 1 : 1;
    const bestStreak = Math.max(streak, parseInt(current['bestStreak'] ?? '0', 10));
    await redis.hSet(key, {
      lastDay: String(dayIndex),
      streak: String(streak),
      bestStreak: String(bestStreak),
      totalVotes: String(parseInt(current['totalVotes'] ?? '0', 10) + 1),
      guiltyVotes: String(
        parseInt(current['guiltyVotes'] ?? '0', 10) + (verdict === 'guilty' ? 1 : 0)
      ),
      notGuiltyVotes: String(
        parseInt(current['notGuiltyVotes'] ?? '0', 10) + (verdict === 'not_guilty' ? 1 : 0)
      ),
    });
    await redis.zAdd(STREAK_LEADERBOARD_KEY, { member: username, score: bestStreak });
  } else {
    // The user changed their mind on the same day's case: shift the guilty/not-guilty tally
    // without touching the streak or the total vote count.
    const guiltyVotes = parseInt(current['guiltyVotes'] ?? '0', 10);
    const notGuiltyVotes = parseInt(current['notGuiltyVotes'] ?? '0', 10);
    await redis.hSet(key, {
      guiltyVotes: String(verdict === 'guilty' ? guiltyVotes + 1 : Math.max(0, guiltyVotes - 1)),
      notGuiltyVotes: String(
        verdict === 'not_guilty' ? notGuiltyVotes + 1 : Math.max(0, notGuiltyVotes - 1)
      ),
    });
  }
}

export async function recordAgreement(username: string, agreed: boolean): Promise<void> {
  if (!agreed) return;
  await redis.hIncrBy(userKey(username), 'agreementCount', 1);
}

function pickProfile(agreementRate: number, guiltyRate: number): JudgeProfile {
  const scores: { profile: JudgeProfile; score: number }[] = [
    { profile: 'peoples_judge', score: agreementRate },
    { profile: 'free_spirit', score: 1 - agreementRate },
    { profile: 'harsh_judge', score: guiltyRate },
    { profile: 'lenient_judge', score: 1 - guiltyRate },
  ];
  scores.sort((a, b) => b.score - a.score);
  return scores[0]!.profile;
}

export async function getJudgeStats(username: string): Promise<JudgeStats> {
  const current = await redis.hGetAll(userKey(username));
  const totalVotes = parseInt(current['totalVotes'] ?? '0', 10);
  const streak = parseInt(current['streak'] ?? '0', 10);

  if (totalVotes === 0) {
    return { streak, totalVotes, agreementPercent: 0, profile: null };
  }

  const agreementCount = parseInt(current['agreementCount'] ?? '0', 10);
  const guiltyVotes = parseInt(current['guiltyVotes'] ?? '0', 10);
  const agreementRate = agreementCount / totalVotes;
  const guiltyRate = guiltyVotes / totalVotes;

  return {
    streak,
    totalVotes,
    agreementPercent: Math.round(agreementRate * 100),
    profile: totalVotes >= 3 ? pickProfile(agreementRate, guiltyRate) : null,
  };
}

export async function getStreakLeaderboard(limit = 5): Promise<StreakLeaderboardEntry[]> {
  const entries = await redis.zRange(STREAK_LEADERBOARD_KEY, 0, limit - 1, {
    by: 'rank',
    reverse: true,
  });
  return entries.map((entry) => ({ username: entry.member, streak: entry.score }));
}
