export const PROMO_TAGS = {
  CASINO: 'casino',
  SPORT: 'sport',
  NEW: 'new',
  YOU_ARE_IN: 'youAreIn'
};

export const PROMO_TYPES = {
  promotion: 'promotions',
  tournament: 'tournaments'
};

export const DEFAULT_PROMO_TYPE = PROMO_TYPES.promotion;

export const DEFAULT_PROMO_TAGS = [
  {
    tagId: PROMO_TAGS.CASINO
  },
  {
    tagId: PROMO_TAGS.SPORT
  },
  {
    tagId: 'youAreIn',
    tagBackground: 'var(--tag_bg_6)',
    tagColor: 'tag_txt_6',
    tagFontSize: 'xs'
  },
  {
    tagId: 'new',
    tagBackground: 'var(--tag_bg_new)',
    tagColor: 'tag_txt_4',
    tagFontSize: 'xs'
  }
];

export const TOURNAMENT_CARD_SIZE = {
  fullWidth: 'fullWidthCard',
  skinny: 'skinnyCard'
};

export const TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT = 10;
