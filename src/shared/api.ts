export type Verdict = "guilty" | "not_guilty";

export type VerdictResult = {
  guiltyPercent: number;
  notGuiltyPercent: number;
  totalVotes: number;
};

export type JudgeProfile = "peoples_judge" | "free_spirit" | "harsh_judge" | "lenient_judge";

export type JudgeStats = {
  streak: number;
  totalVotes: number;
  agreementPercent: number;
  profile: JudgeProfile | null;
};

export type CaseResponse = {
  type: "case";
  dayIndex: number;
  caseNumber: number;
  facts: string;
  plaintiff: string;
  defense: string;
  communityAuthor: string | null;
  username: string;
  userVerdict: Verdict | null;
  result: VerdictResult | null;
  stats: JudgeStats;
  commentPosted: boolean;
  isModerator: boolean;
};

export type VerdictRequest = {
  verdict: Verdict;
  locale?: string;
};

export type CommentRequest = {
  reason: string;
  locale?: string;
};

export type CommentResponse = {
  type: "comment";
  posted: boolean;
  postedAsUser: boolean;
};

export type CaseSubmissionRequest = {
  facts: string;
  plaintiff: string;
  defense: string;
};

export type CaseSubmissionResponse = {
  type: "submission";
  status: "queued" | "already_pending";
};

export type PendingSubmission = {
  id: string;
  facts: string;
  plaintiff: string;
  defense: string;
  author: string;
  submittedAt: number;
};

export type PendingSubmissionsResponse = {
  type: "submissions";
  pending: PendingSubmission[];
};

export type SubmissionDecision = "approve" | "reject";

export type SubmissionDecisionRequest = {
  id: string;
  decision: SubmissionDecision;
};

export type SubmissionDecisionResponse = {
  type: "decision";
  decision: SubmissionDecision;
  scheduledCaseNumber: number | null;
};

export type StreakLeaderboardEntry = {
  username: string;
  streak: number;
};

export type StreakLeaderboardResponse = {
  type: "leaderboard";
  entries: StreakLeaderboardEntry[];
};
