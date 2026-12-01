import { showForm, showToast } from '@devvit/web/client';
import { createScene } from './scene';
import { getLocale, nextLocale, setLocale } from './locale';
import { STRINGS } from './strings';
import {
  playBip,
  playEntranceSting,
  playPleaSting,
  playVerdictSting,
  startAmbience,
  unlockAudio,
} from './sound';
import { LOCALE_LABELS } from '../shared/i18n';
import { verdictLabel as translateVerdict } from '../shared/verdictStrings';
import type {
  CaseResponse,
  CaseSubmissionRequest,
  CaseSubmissionResponse,
  CommentRequest,
  CommentResponse,
  JudgeStats,
  PendingSubmissionsResponse,
  StreakLeaderboardEntry,
  StreakLeaderboardResponse,
  SubmissionDecision,
  SubmissionDecisionRequest,
  SubmissionDecisionResponse,
  Verdict,
  VerdictRequest,
} from '../shared/api';

const langSwitch = document.getElementById('lang-switch') as HTMLButtonElement;

const entranceScreen = document.getElementById('entrance-screen') as HTMLElement;
const entranceTextEl = document.getElementById('entrance-text') as HTMLParagraphElement;
const courtroomUi = document.getElementById('courtroom-ui') as HTMLElement;

const caseHeader = document.getElementById('case-header') as HTMLElement;
const caseNumberEl = document.getElementById('case-number') as HTMLSpanElement;
const factsEl = document.getElementById('facts') as HTMLParagraphElement;
const caseCreditEl = document.getElementById('case-credit') as HTMLParagraphElement;
const btnRetry = document.getElementById('btn-retry') as HTMLButtonElement;
const btnModerate = document.getElementById('btn-moderate') as HTMLButtonElement;
const btnPropose = document.getElementById('btn-propose') as HTMLButtonElement;

const pleaCaption = document.getElementById('plea-caption') as HTMLElement;
const pleaLabelEl = document.getElementById('plea-label') as HTMLSpanElement;
const pleaTextEl = document.getElementById('plea-text') as HTMLParagraphElement;
const btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;

const resultScreen = document.getElementById('result-screen') as HTMLElement;
const verdictBar = document.getElementById('verdict-bar') as HTMLElement;

const resultLeadEl = document.getElementById('result-lead') as HTMLParagraphElement;
const resultEtaEl = document.getElementById('result-eta') as HTMLParagraphElement;
const resultIdentityEl = document.getElementById(
  'result-identity'
) as HTMLParagraphElement;

const resultNextEl = document.getElementById('result-next') as HTMLParagraphElement;
const leaderboardBlock = document.getElementById('leaderboard') as HTMLElement;
const leaderboardTitleEl = document.getElementById('leaderboard-title') as HTMLParagraphElement;
const leaderboardListEl = document.getElementById('leaderboard-list') as HTMLOListElement;

const reasonBlock = document.getElementById('reason-block') as HTMLElement;
const reasonLabelEl = document.getElementById('reason-label') as HTMLLabelElement;
const reasonInput = document.getElementById('reason-input') as HTMLTextAreaElement;
const btnPublish = document.getElementById('btn-publish') as HTMLButtonElement;
const reasonConfirmation = document.getElementById(
  'reason-confirmation'
) as HTMLElement;

const btnGuilty = document.getElementById('btn-guilty') as HTMLButtonElement;
const btnNotGuilty = document.getElementById('btn-not-guilty') as HTMLButtonElement;

const scene = createScene();

let locale = getLocale();
let latestCase: CaseResponse | null = null;

function s() {
  return STRINGS[locale];
}

function applyStaticStrings(): void {
  const strings = s();
  langSwitch.textContent = LOCALE_LABELS[locale];
  entranceTextEl.textContent = strings.entranceText;
  btnRetry.textContent = strings.retry;
  btnModerate.textContent = strings.reviewSubmitted;
  reasonLabelEl.textContent = strings.yourReasoning;
  reasonInput.placeholder = strings.reasonPlaceholder;
  btnPublish.textContent = strings.postToComments;
  reasonConfirmation.textContent = strings.verdictPosted;
  resultNextEl.textContent = strings.comeBackTomorrow;
  leaderboardTitleEl.textContent = strings.longestStreaks;
  btnPropose.textContent = strings.submitCase;
  btnGuilty.textContent = strings.guiltyButton;
  btnNotGuilty.innerHTML = strings.notGuiltyButton.replace('\n', '<br />');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function typeWords(
  el: HTMLElement,
  text: string,
  pitch: 'high' | 'low'
): Promise<void> {
  el.textContent = '';
  const words = text.split(' ');
  for (const word of words) {
    if (el.childNodes.length > 0) el.append(' ');
    const wordEl = document.createElement('span');
    wordEl.className = 'word-pop';
    wordEl.textContent = word;
    el.append(wordEl);
    playBip(pitch);
    await sleep(85);
  }
}

function waitForContinue(label: string): Promise<void> {
  btnContinue.textContent = label;
  btnContinue.classList.remove('hidden');
  return new Promise((resolve) => {
    btnContinue.addEventListener(
      'click',
      () => {
        btnContinue.classList.add('hidden');
        resolve();
      },
      { once: true }
    );
  });
}

// The new day (and the recap with percentages) lands at 5am UTC, i.e.
// midnight US Eastern time — see DAY_RESET_HOUR_UTC in cases.ts.
const DAY_RESET_HOUR_UTC = 5;

function describeVerdictEta(): string {
  const now = new Date();
  const todayResetUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    DAY_RESET_HOUR_UTC
  );
  const nextResetUtc = new Date(
    todayResetUtc > now.getTime() ? todayResetUtc : todayResetUtc + 24 * 60 * 60 * 1000
  );
  const localTime = nextResetUtc.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return s().verdictEta(localTime);
}

function describeIdentity(stats: JudgeStats): string {
  const strings = s();
  const parts: string[] = [];
  if (stats.streak > 1) parts.push(strings.daysStreak(stats.streak));
  if (stats.profile) parts.push(strings.profiles[stats.profile]);
  if (stats.totalVotes > 0) parts.push(strings.agreementWithMajority(stats.agreementPercent));
  return parts.join(' · ');
}

async function playPlea(role: 'plaintiff' | 'defense', text: string): Promise<void> {
  const strings = s();
  pleaLabelEl.textContent = role === 'plaintiff' ? strings.plaintiffLabel : strings.defenseLabel;
  pleaLabelEl.className = `dialog-tab plea-label--${role}`;
  pleaTextEl.textContent = '';
  pleaCaption.classList.remove('hidden');

  scene.focusOn(role);
  playPleaSting();
  await typeWords(pleaTextEl, text, role === 'plaintiff' ? 'high' : 'low');
}

async function playCaseIntro(data: CaseResponse): Promise<void> {
  caseHeader.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  pleaCaption.classList.add('hidden');
  verdictBar.classList.add('hidden');
  btnContinue.classList.add('hidden');
  factsEl.textContent = data.facts;
  scene.focusOn('judge');

  await sleep(900);
  await playPlea('plaintiff', data.plaintiff);
  await waitForContinue(s().hearDefense);

  await playPlea('defense', data.defense);
  await waitForContinue(s().readyToRule);

  pleaCaption.classList.add('hidden');
  scene.focusOn('judge');
  await sleep(400);

  verdictBar.classList.remove('hidden');
  btnGuilty.disabled = false;
  btnNotGuilty.disabled = false;
}

function showCaseInstant(data: CaseResponse): void {
  caseHeader.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  pleaCaption.classList.add('hidden');
  verdictBar.classList.remove('hidden');
  factsEl.textContent = data.facts;
  scene.focusOn('judge');
  btnGuilty.disabled = false;
  btnNotGuilty.disabled = false;
}

function renderCase(data: CaseResponse, animate: boolean): void {
  latestCase = data;
  caseNumberEl.textContent = s().caseNumber(data.caseNumber);

  if (data.communityAuthor) {
    caseCreditEl.textContent = s().caseSubmittedBy(data.communityAuthor);
    caseCreditEl.classList.remove('hidden');
  } else {
    caseCreditEl.classList.add('hidden');
  }
  btnModerate.classList.toggle('hidden', !data.isModerator);

  if (data.userVerdict && data.result) {
    renderResult(data);
  } else if (animate) {
    void playCaseIntro(data);
  } else {
    showCaseInstant(data);
  }
}

function renderResult(data: CaseResponse): void {
  const { userVerdict, stats, commentPosted } = data;
  if (!userVerdict) return;

  caseHeader.classList.add('hidden');
  pleaCaption.classList.add('hidden');
  verdictBar.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scene.focusOn('judge');

  resultLeadEl.textContent = s().youRenderedVerdict(
    translateVerdict(userVerdict, locale).toUpperCase()
  );
  resultEtaEl.textContent = describeVerdictEta();
  resultIdentityEl.textContent = describeIdentity(stats);

  scene.reactCrowd(userVerdict === 'guilty' ? 'disappointed' : 'clap');
  void loadLeaderboard();

  if (commentPosted) {
    reasonBlock.classList.add('hidden');
    reasonConfirmation.classList.remove('hidden');
  } else {
    reasonBlock.classList.remove('hidden');
    reasonConfirmation.classList.add('hidden');
  }
}

function renderLeaderboard(entries: StreakLeaderboardEntry[]): void {
  leaderboardListEl.innerHTML = '';
  if (entries.length === 0) {
    leaderboardBlock.classList.add('hidden');
    return;
  }

  leaderboardBlock.classList.remove('hidden');
  for (const entry of entries) {
    const item = document.createElement('li');
    item.textContent = s().leaderboardEntry(entry.username, entry.streak);
    leaderboardListEl.append(item);
  }
}

async function loadLeaderboard(): Promise<void> {
  try {
    const response = await fetch('/api/leaderboard/streak');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as StreakLeaderboardResponse;
    renderLeaderboard(data.entries);
  } catch (err) {
    console.error('Error loading leaderboard:', err);
    leaderboardBlock.classList.add('hidden');
  }
}

async function loadCase(animate: boolean): Promise<void> {
  btnRetry.classList.add('hidden');
  try {
    const response = await fetch(`/api/case/today?locale=${locale}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as CaseResponse;
    renderCase(data, animate);
  } catch (err) {
    console.error("Error loading today's case:", err);
    factsEl.textContent = s().caseLoadError;
    btnRetry.classList.remove('hidden');
  }
}

btnRetry.addEventListener('click', () => void loadCase(true));

langSwitch.addEventListener('click', () => {
  locale = nextLocale(locale);
  setLocale(locale);
  applyStaticStrings();
  if (latestCase) void loadCase(false);
});

async function submitVerdict(verdict: Verdict): Promise<void> {
  btnGuilty.disabled = true;
  btnNotGuilty.disabled = true;
  verdictBar.classList.add('hidden');

  await new Promise<void>((resolve) => {
    scene.slamGavel(() => {
      playVerdictSting(verdict);
      resolve();
    });
  });
  await sleep(500); // the silence before the reveal

  try {
    const response = await fetch('/api/case/verdict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ verdict, locale } satisfies VerdictRequest),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as CaseResponse;
    renderCase(data, false);
  } catch (err) {
    console.error('Error submitting verdict:', err);
    verdictBar.classList.remove('hidden');
    btnGuilty.disabled = false;
    btnNotGuilty.disabled = false;
  }
}

async function submitComment(): Promise<void> {
  const reason = reasonInput.value.trim();
  if (!reason) return;

  btnPublish.disabled = true;
  try {
    const response = await fetch('/api/case/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason, locale } satisfies CommentRequest),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    (await response.json()) as CommentResponse;
    reasonBlock.classList.add('hidden');
    reasonConfirmation.classList.remove('hidden');
  } catch (err) {
    console.error('Error publishing comment:', err);
    btnPublish.disabled = false;
  }
}

reasonInput.addEventListener('input', () => {
  btnPublish.disabled = reasonInput.value.trim().length === 0;
});

async function proposeCase(): Promise<void> {
  const strings = s();
  const result = await showForm({
    title: strings.submitCaseTitle,
    description: strings.submitCaseDescription,
    fields: [
      {
        type: 'paragraph',
        name: 'facts',
        label: strings.factsQuestionLabel,
        required: true,
      },
      {
        type: 'paragraph',
        name: 'plaintiff',
        label: strings.plaintiffPleaLabel,
        required: true,
      },
      {
        type: 'paragraph',
        name: 'defense',
        label: strings.defensePleaLabel,
        required: true,
      },
    ],
    acceptLabel: strings.send,
  });
  if (result.action !== 'SUBMITTED') return;

  try {
    const response = await fetch('/api/case/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        facts: result.values.facts,
        plaintiff: result.values.plaintiff,
        defense: result.values.defense,
      } satisfies CaseSubmissionRequest),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as CaseSubmissionResponse;
    showToast(
      data.status === 'already_pending' ? strings.alreadyPendingToast : strings.caseSubmittedToast
    );
  } catch (err) {
    console.error('Error submitting case:', err);
    showToast(strings.submitCaseErrorToast);
  }
}

async function moderateNext(): Promise<void> {
  const strings = s();
  try {
    const response = await fetch('/api/submissions/pending');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as PendingSubmissionsResponse;

    const submission = data.pending[0];
    if (!submission) {
      showToast(strings.noPendingCasesToast);
      return;
    }

    const result = await showForm({
      title: strings.moderateCaseTitle(submission.author),
      fields: [
        {
          type: 'paragraph',
          name: 'facts',
          label: strings.factsFieldLabel,
          defaultValue: submission.facts,
          disabled: true,
        },
        {
          type: 'paragraph',
          name: 'plaintiff',
          label: strings.plaintiffLabel,
          defaultValue: submission.plaintiff,
          disabled: true,
        },
        {
          type: 'paragraph',
          name: 'defense',
          label: strings.defenseLabel,
          defaultValue: submission.defense,
          disabled: true,
        },
        {
          type: 'select',
          name: 'decision',
          label: strings.decisionLabel,
          options: [
            { label: strings.approveLabel, value: 'approve' },
            { label: strings.rejectLabel, value: 'reject' },
          ],
          required: true,
        },
      ],
      acceptLabel: strings.confirmLabel,
    });
    if (result.action !== 'SUBMITTED') return;

    const decision = result.values.decision[0] as SubmissionDecision;
    const decideResponse = await fetch('/api/submissions/decide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: submission.id,
        decision,
      } satisfies SubmissionDecisionRequest),
    });
    if (!decideResponse.ok) throw new Error(`HTTP error! status: ${decideResponse.status}`);
    const decideData = (await decideResponse.json()) as SubmissionDecisionResponse;

    showToast(
      decideData.decision === 'approve'
        ? strings.caseApprovedToast(decideData.scheduledCaseNumber ?? 0)
        : strings.caseRejectedToast
    );
  } catch (err) {
    console.error('Error moderating submission:', err);
    showToast(strings.moderationErrorToast);
  }
}

btnGuilty.addEventListener('click', () => void submitVerdict('guilty'));
btnNotGuilty.addEventListener('click', () => void submitVerdict('not_guilty'));
btnPublish.addEventListener('click', () => void submitComment());
btnPropose.addEventListener('click', () => void proposeCase());
btnModerate.addEventListener('click', () => void moderateNext());

btnGuilty.disabled = true;
btnNotGuilty.disabled = true;

applyStaticStrings();

entranceScreen.addEventListener(
  'click',
  () => {
    unlockAudio();
    playEntranceSting();
    startAmbience();
    entranceTextEl.textContent = s().allRise;
    entranceScreen.style.cursor = 'default';
    scene.playEntrance(() => {
      entranceScreen.classList.add('hidden');
      courtroomUi.classList.remove('hidden');
      void loadCase(true);
    });
  },
  { once: true }
);
