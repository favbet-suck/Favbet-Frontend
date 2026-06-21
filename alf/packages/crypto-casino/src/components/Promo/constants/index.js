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
    tagId: PROMO_TAGS.CASINO,
    tagBackground: 'var(--tag_casino)',
    tagColor: 'tag_txt_4'
  },
  {
    tagId: PROMO_TAGS.SPORT,
    tagBackground: 'var(--tag_sport)',
    tagColor: 'tag_txt_4'
  },
  {
    tagId: PROMO_TAGS.NEW,
    tagBackground: 'var(--tag_new)',
    tagColor: 'tag_txt_4',
    tagFontSize: 'xs'
  },
  {
    tagId: PROMO_TAGS.YOU_ARE_IN,
    tagBackground: 'var(--state_success)',
    tagColor: 'tag_txt_2',
    tagFontSize: 'xs'
  }
];

export const TOURNAMENT_CARD_SIZE = {
  fullWidth: 'fullWidthCard',
  skinny: 'skinnyCard'
};

export const TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT = 10;
