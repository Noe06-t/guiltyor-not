import type { Locale } from './i18n';
import type { Verdict } from './api';

const VERDICT_LABELS: Record<Locale, { guilty: string; notGuilty: string }> = {
  en: { guilty: 'Guilty', notGuilty: 'Not guilty' },
  fr: { guilty: 'Coupable', notGuilty: 'Non coupable' },
  es: { guilty: 'Culpable', notGuilty: 'No culpable' },
  pt: { guilty: 'Culpado', notGuilty: 'Inocente' },
};

export function verdictLabel(verdict: Verdict, locale: Locale): string {
  const labels = VERDICT_LABELS[locale];
  return verdict === 'guilty' ? labels.guilty : labels.notGuilty;
}

const RULED_LIKE: Record<Locale, (percent: number) => string> = {
  en: (percent) => `ruled like ${percent}% of judges`,
  fr: (percent) => `a jugé comme ${percent} % des juges`,
  es: (percent) => `falló como el ${percent}% de los jueces`,
  pt: (percent) => `julgou como ${percent}% dos jurados`,
};

export function ruledLikeText(locale: Locale, percent: number): string {
  return RULED_LIKE[locale](percent);
}

const RULED_AS: Record<Locale, (username: string, verdict: string, percent: number) => string> = {
  en: (username, verdict, percent) => `u/${username} ruled **${verdict}**, like ${percent}% of judges:`,
  fr: (username, verdict, percent) => `u/${username} a jugé **${verdict}**, comme ${percent} % des juges :`,
  es: (username, verdict, percent) => `u/${username} falló **${verdict}**, como el ${percent}% de los jueces:`,
  pt: (username, verdict, percent) => `u/${username} julgou **${verdict}**, como ${percent}% dos jurados:`,
};

export function ruledAsText(
  locale: Locale,
  username: string,
  verdict: string,
  percent: number
): string {
  return RULED_AS[locale](username, verdict, percent);
}
