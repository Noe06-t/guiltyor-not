import { navigateTo, requestExpandedMode } from '@devvit/web/client';
import type { CaseResponse } from '../shared/api';
import { playFolderOpen, unlockAudio } from './sound';
import { getLocale, nextLocale, setLocale } from './locale';
import { STRINGS } from './strings';
import { LOCALE_LABELS } from '../shared/i18n';

const langSwitch = document.getElementById('lang-switch') as HTMLButtonElement;
const folderTabEl = document.getElementById('folder-tab') as HTMLDivElement;
const taglineEl = document.getElementById('tagline') as HTMLParagraphElement;
const docsLink = document.getElementById('docs-link') as HTMLDivElement;
const playtestLink = document.getElementById('playtest-link') as HTMLDivElement;
const discordLink = document.getElementById('discord-link') as HTMLDivElement;
const startButton = document.getElementById('start-button') as HTMLButtonElement;
const caseNumberEl = document.getElementById('case-number') as HTMLParagraphElement;

let locale = getLocale();
let caseNumber = 0;

function applyStrings(): void {
  const strings = STRINGS[locale];
  langSwitch.textContent = LOCALE_LABELS[locale];
  folderTabEl.textContent = strings.caseFileTab;
  taglineEl.textContent = strings.tagline;
  startButton.textContent = strings.playButton;
  if (caseNumber > 0) caseNumberEl.textContent = strings.caseNumber(caseNumber);
}

langSwitch.addEventListener('click', () => {
  locale = nextLocale(locale);
  setLocale(locale);
  applyStrings();
});

startButton.addEventListener('click', (e) => {
  unlockAudio();
  playFolderOpen();
  requestExpandedMode(e, 'game');
});

docsLink.addEventListener('click', () => {
  navigateTo('https://developers.reddit.com/docs');
});

playtestLink.addEventListener('click', () => {
  navigateTo('https://www.reddit.com/r/Devvit');
});

discordLink.addEventListener('click', () => {
  navigateTo('https://discord.com/invite/R7yu2wh9Qz');
});

async function loadCaseNumber(): Promise<void> {
  try {
    const response = await fetch(`/api/case/today?locale=${locale}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = (await response.json()) as CaseResponse;
    caseNumber = data.caseNumber;
    caseNumberEl.textContent = STRINGS[locale].caseNumber(caseNumber);
  } catch (err) {
    console.error('Error loading case number:', err);
  }
}

applyStrings();
void loadCaseNumber();
