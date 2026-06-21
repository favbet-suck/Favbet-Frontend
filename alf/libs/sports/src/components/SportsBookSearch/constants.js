export const TYPES = {
  PRE_BET: 0,
  LIVE: 1,
  ALL: [0, 1]
};

export const TITLES = {
  [TYPES.PRE_BET]: 'sportsbookSearch.prebetTitle',
  [TYPES.LIVE]: 'sportsbookSearch.liveTitle'
};

export const DATA_ROLE_BY_TYPE = {
  [TYPES.PRE_BET]: 'prematch-search-results-section-header',
  [TYPES.LIVE]: 'live-search-results-section-header'
};
