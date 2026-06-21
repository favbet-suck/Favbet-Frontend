export const PANDASCORE_LANG_TO_LOCALE: Record<string, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  ru: 'uk-UA', // 'ru-RU',
  sv: 'sv-SE',
  fi: 'fi-FI',
  uk: 'uk-UA',
  pt: 'pt-BR',
  ko: 'ko-KR',
  no: 'no-NO',
  de: 'de-DE',
  pl: 'pl-PL',
  hu: 'hu-HU'
};

export const PandascoreBlock = {
  GENERAL_STATS: 'name',
  HEAD_TO_HEAD: 'head-to-head',
  FORM_GUIDE: 'form-guide',
  TEAM_STATS: 'teams-stats',
  PLAYER_STATS: 'players-stats'
} as const;

export type PandascoreBlock =
  (typeof PandascoreBlock)[keyof typeof PandascoreBlock];
