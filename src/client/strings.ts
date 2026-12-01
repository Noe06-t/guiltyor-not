import type { Locale } from '../shared/i18n';
import type { JudgeProfile } from '../shared/api';

type Strings = {
  entranceText: string;
  allRise: string;
  caseNumber: (n: number) => string;
  retry: string;
  reviewSubmitted: string;
  yourReasoning: string;
  reasonPlaceholder: string;
  postToComments: string;
  verdictPosted: string;
  comeBackTomorrow: string;
  longestStreaks: string;
  submitCase: string;
  guiltyButton: string;
  notGuiltyButton: string;
  hearDefense: string;
  readyToRule: string;
  plaintiffLabel: string;
  defenseLabel: string;
  caseSubmittedBy: (author: string) => string;
  youRenderedVerdict: (verdict: string) => string;
  verdictEta: (time: string) => string;
  daysStreak: (n: number) => string;
  agreementWithMajority: (percent: number) => string;
  profiles: Record<JudgeProfile, string>;
  caseLoadError: string;
  leaderboardEntry: (username: string, streak: number) => string;
  submitCaseTitle: string;
  submitCaseDescription: string;
  factsQuestionLabel: string;
  plaintiffPleaLabel: string;
  defensePleaLabel: string;
  send: string;
  alreadyPendingToast: string;
  caseSubmittedToast: string;
  submitCaseErrorToast: string;
  noPendingCasesToast: string;
  moderateCaseTitle: (author: string) => string;
  factsFieldLabel: string;
  decisionLabel: string;
  approveLabel: string;
  rejectLabel: string;
  confirmLabel: string;
  caseApprovedToast: (num: number) => string;
  caseRejectedToast: string;
  moderationErrorToast: string;
  playButton: string;
  caseFileTab: string;
  tagline: string;
};

export const STRINGS: Record<Locale, Strings> = {
  en: {
    entranceText: 'Tap the screen to enter the courtroom.',
    allRise: 'All rise, the court is now in session.',
    caseNumber: (n) => `Case #${n}`,
    retry: 'Retry',
    reviewSubmitted: 'Review submitted cases',
    yourReasoning: 'Your reasoning',
    reasonPlaceholder: 'Why did you rule this way?',
    postToComments: 'Post to the comments',
    verdictPosted: 'Your verdict has been posted to the comments.',
    comeBackTomorrow: 'Come back tomorrow for the next case.',
    longestStreaks: '🏆 Longest streaks',
    submitCase: 'Submit a case →',
    guiltyButton: 'Guilty',
    notGuiltyButton: 'Not\nguilty',
    hearDefense: 'Hear the defense →',
    readyToRule: "I'm ready to rule",
    plaintiffLabel: 'Plaintiff',
    defenseLabel: 'Defense',
    caseSubmittedBy: (author) => `Case submitted by u/${author}`,
    youRenderedVerdict: (verdict) => `You rendered your verdict: ${verdict}.`,
    verdictEta: (time) => `The community's verdict will be revealed tomorrow starting at ${time} (local time).`,
    daysStreak: (n) => `${n}-day streak`,
    agreementWithMajority: (percent) => `agreement with the majority: ${percent}%`,
    profiles: {
      peoples_judge: "People's Judge",
      free_spirit: 'Free Spirit',
      harsh_judge: 'Harsh Judge',
      lenient_judge: 'Lenient Judge',
    },
    caseLoadError: "Today's case could not be loaded.",
    leaderboardEntry: (username, streak) => `u/${username} — ${streak} day${streak > 1 ? 's' : ''}`,
    submitCaseTitle: 'Submit a case',
    submitCaseDescription: "Explain who's accused of what, then write both pleas.",
    factsQuestionLabel: "The case: who's accused of what?",
    plaintiffPleaLabel: "Plaintiff's plea",
    defensePleaLabel: "Defense's plea",
    send: 'Send',
    alreadyPendingToast: 'You already have a case awaiting review.',
    caseSubmittedToast: "Case submitted! It'll be played once a moderator approves it.",
    submitCaseErrorToast: 'Could not submit the case.',
    noPendingCasesToast: 'No cases pending review.',
    moderateCaseTitle: (author) => `Case submitted by u/${author}`,
    factsFieldLabel: 'The facts',
    decisionLabel: 'Decision',
    approveLabel: 'Approve',
    rejectLabel: 'Reject',
    confirmLabel: 'Confirm',
    caseApprovedToast: (num) => `Case approved: it'll be played as case #${num}.`,
    caseRejectedToast: 'Case rejected.',
    moderationErrorToast: 'Error while reviewing the submission.',
    playButton: 'New Case',
    caseFileTab: 'Case File',
    tagline: 'Two pleas. One gavel. Your verdict.',
  },
  fr: {
    entranceText: "Touche l'écran pour entrer dans la salle.",
    allRise: 'La cour ! Veuillez vous lever.',
    caseNumber: (n) => `Affaire n°${n}`,
    retry: 'Réessayer',
    reviewSubmitted: 'Modérer les affaires proposées',
    yourReasoning: 'Ta raison',
    reasonPlaceholder: 'Pourquoi as-tu tranché ainsi ?',
    postToComments: 'Publier dans les commentaires',
    verdictPosted: 'Ton verdict est publié dans les commentaires.',
    comeBackTomorrow: "Reviens demain pour l'affaire suivante.",
    longestStreaks: '🏆 Plus longues séries',
    submitCase: 'Proposer une affaire →',
    guiltyButton: 'Coupable',
    notGuiltyButton: 'Non\ncoupable',
    hearDefense: 'Écouter la défense →',
    readyToRule: 'Je suis prêt à juger',
    plaintiffLabel: 'Partie civile',
    defenseLabel: 'Défense',
    caseSubmittedBy: (author) => `Affaire proposée par u/${author}`,
    youRenderedVerdict: (verdict) => `Tu as rendu ton verdict : ${verdict}.`,
    verdictEta: (time) => `Le verdict de la communauté sera révélé demain à partir de ${time} (heure locale).`,
    daysStreak: (n) => `${n} jours de suite`,
    agreementWithMajority: (percent) => `accord avec la majorité : ${percent} %`,
    profiles: {
      peoples_judge: 'Juge du peuple',
      free_spirit: 'Esprit libre',
      harsh_judge: 'Juge sévère',
      lenient_judge: 'Juge clément',
    },
    caseLoadError: "L'affaire du jour n'a pas pu être chargée.",
    leaderboardEntry: (username, streak) => `u/${username} — ${streak} jour${streak > 1 ? 's' : ''}`,
    submitCaseTitle: 'Proposer une affaire',
    submitCaseDescription: "Explique qui est accusé de quoi, puis écris les deux plaidoyers.",
    factsQuestionLabel: "L'affaire : qui est accusé de quoi ?",
    plaintiffPleaLabel: 'Plaidoyer de la partie civile',
    defensePleaLabel: 'Plaidoyer de la défense',
    send: 'Envoyer',
    alreadyPendingToast: 'Tu as déjà une affaire en attente de validation.',
    caseSubmittedToast: "Affaire envoyée ! Elle sera jouée si elle est validée par un modérateur.",
    submitCaseErrorToast: "Impossible d'envoyer l'affaire.",
    noPendingCasesToast: 'Aucune affaire en attente.',
    moderateCaseTitle: (author) => `Affaire proposée par u/${author}`,
    factsFieldLabel: 'Les faits',
    decisionLabel: 'Décision',
    approveLabel: 'Approuver',
    rejectLabel: 'Rejeter',
    confirmLabel: 'Valider',
    caseApprovedToast: (num) => `Affaire approuvée : elle sera jouée comme affaire n°${num}.`,
    caseRejectedToast: 'Affaire rejetée.',
    moderationErrorToast: 'Erreur pendant la modération.',
    playButton: 'Nouvelle affaire',
    caseFileTab: 'Dossier judiciaire',
    tagline: 'Deux plaidoyers. Un marteau. Ton verdict.',
  },
  es: {
    entranceText: 'Toca la pantalla para entrar a la sala.',
    allRise: 'Pónganse de pie, la sesión está abierta.',
    caseNumber: (n) => `Caso #${n}`,
    retry: 'Reintentar',
    reviewSubmitted: 'Revisar casos propuestos',
    yourReasoning: 'Tu razonamiento',
    reasonPlaceholder: '¿Por qué fallaste así?',
    postToComments: 'Publicar en los comentarios',
    verdictPosted: 'Tu veredicto se publicó en los comentarios.',
    comeBackTomorrow: 'Vuelve mañana para el siguiente caso.',
    longestStreaks: '🏆 Rachas más largas',
    submitCase: 'Proponer un caso →',
    guiltyButton: 'Culpable',
    notGuiltyButton: 'No\nculpable',
    hearDefense: 'Escuchar la defensa →',
    readyToRule: 'Estoy listo para fallar',
    plaintiffLabel: 'Demandante',
    defenseLabel: 'Defensa',
    caseSubmittedBy: (author) => `Caso propuesto por u/${author}`,
    youRenderedVerdict: (verdict) => `Emitiste tu veredicto: ${verdict}.`,
    verdictEta: (time) => `El veredicto de la comunidad se revelará mañana a partir de las ${time} (hora local).`,
    daysStreak: (n) => `racha de ${n} días`,
    agreementWithMajority: (percent) => `acuerdo con la mayoría: ${percent}%`,
    profiles: {
      peoples_judge: 'Juez del pueblo',
      free_spirit: 'Espíritu libre',
      harsh_judge: 'Juez severo',
      lenient_judge: 'Juez indulgente',
    },
    caseLoadError: 'No se pudo cargar el caso de hoy.',
    leaderboardEntry: (username, streak) => `u/${username} — ${streak} día${streak > 1 ? 's' : ''}`,
    submitCaseTitle: 'Proponer un caso',
    submitCaseDescription: 'Explica quién está acusado de qué, y luego escribe ambos alegatos.',
    factsQuestionLabel: '¿El caso: quién está acusado de qué?',
    plaintiffPleaLabel: 'Alegato de la demandante',
    defensePleaLabel: 'Alegato de la defensa',
    send: 'Enviar',
    alreadyPendingToast: 'Ya tienes un caso esperando revisión.',
    caseSubmittedToast: '¡Caso enviado! Se jugará una vez que un moderador lo apruebe.',
    submitCaseErrorToast: 'No se pudo enviar el caso.',
    noPendingCasesToast: 'No hay casos pendientes de revisión.',
    moderateCaseTitle: (author) => `Caso propuesto por u/${author}`,
    factsFieldLabel: 'Los hechos',
    decisionLabel: 'Decisión',
    approveLabel: 'Aprobar',
    rejectLabel: 'Rechazar',
    confirmLabel: 'Confirmar',
    caseApprovedToast: (num) => `Caso aprobado: se jugará como caso #${num}.`,
    caseRejectedToast: 'Caso rechazado.',
    moderationErrorToast: 'Error al revisar la propuesta.',
    playButton: 'Nuevo caso',
    caseFileTab: 'Expediente',
    tagline: 'Dos alegatos. Un mazo. Tu veredicto.',
  },
  pt: {
    entranceText: 'Toque na tela para entrar no tribunal.',
    allRise: 'Todos de pé, a sessão está aberta.',
    caseNumber: (n) => `Caso #${n}`,
    retry: 'Tentar novamente',
    reviewSubmitted: 'Revisar casos enviados',
    yourReasoning: 'Seu argumento',
    reasonPlaceholder: 'Por que você decidiu assim?',
    postToComments: 'Publicar nos comentários',
    verdictPosted: 'Seu veredito foi publicado nos comentários.',
    comeBackTomorrow: 'Volte amanhã para o próximo caso.',
    longestStreaks: '🏆 Maiores sequências',
    submitCase: 'Enviar um caso →',
    guiltyButton: 'Culpado',
    notGuiltyButton: 'Inocente',
    hearDefense: 'Ouvir a defesa →',
    readyToRule: 'Estou pronto para decidir',
    plaintiffLabel: 'Acusação',
    defenseLabel: 'Defesa',
    caseSubmittedBy: (author) => `Caso enviado por u/${author}`,
    youRenderedVerdict: (verdict) => `Você deu seu veredito: ${verdict}.`,
    verdictEta: (time) => `O veredito da comunidade será revelado amanhã a partir das ${time} (horário local).`,
    daysStreak: (n) => `sequência de ${n} dias`,
    agreementWithMajority: (percent) => `concordância com a maioria: ${percent}%`,
    profiles: {
      peoples_judge: 'Juiz do povo',
      free_spirit: 'Espírito livre',
      harsh_judge: 'Juiz rígido',
      lenient_judge: 'Juiz tolerante',
    },
    caseLoadError: 'Não foi possível carregar o caso de hoje.',
    leaderboardEntry: (username, streak) => `u/${username} — ${streak} dia${streak > 1 ? 's' : ''}`,
    submitCaseTitle: 'Enviar um caso',
    submitCaseDescription: 'Explique quem é acusado de quê, depois escreva os dois argumentos.',
    factsQuestionLabel: 'O caso: quem é acusado de quê?',
    plaintiffPleaLabel: 'Argumento da acusação',
    defensePleaLabel: 'Argumento da defesa',
    send: 'Enviar',
    alreadyPendingToast: 'Você já tem um caso esperando revisão.',
    caseSubmittedToast: 'Caso enviado! Ele será jogado assim que um moderador aprovar.',
    submitCaseErrorToast: 'Não foi possível enviar o caso.',
    noPendingCasesToast: 'Nenhum caso pendente de revisão.',
    moderateCaseTitle: (author) => `Caso enviado por u/${author}`,
    factsFieldLabel: 'Os fatos',
    decisionLabel: 'Decisão',
    approveLabel: 'Aprovar',
    rejectLabel: 'Rejeitar',
    confirmLabel: 'Confirmar',
    caseApprovedToast: (num) => `Caso aprovado: será jogado como caso #${num}.`,
    caseRejectedToast: 'Caso rejeitado.',
    moderationErrorToast: 'Erro ao revisar o envio.',
    playButton: 'Novo caso',
    caseFileTab: 'Processo',
    tagline: 'Dois argumentos. Um martelo. Seu veredito.',
  },
};
