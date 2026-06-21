import { progressBarStates } from '@namespace/bonuses';

export const PROGRESS_BAR_STATES_COLORS = {
  [progressBarStates.ACTIVE]: 'po_accent_color_1',
  [progressBarStates.DISABLED]: 'po_accent_color_1',
  [progressBarStates.NOT_ACTIVE]: 'po_accent_color_1',
  [progressBarStates.EXPIRED]: 'po_accent_color_1',
  [progressBarStates.COMPLETED]: 'po_accent_color_1'
};

export const BONUS_CARD_COLORS = {
  BLUE: 'blue',
  GREEN: 'green',
  ORANGE: 'orange'
};

export const CARD_COLOR_TO_THEME_COLOR = {
  [BONUS_CARD_COLORS.BLUE]: 'accent_color_2',
  [BONUS_CARD_COLORS.ORANGE]: 'tag_bg_2',
  [BONUS_CARD_COLORS.GREEN]: 'accent_color_4'
} as const;
export const CARD_COLOR_TO_ACTION_BTN_PROPS = {
  [BONUS_CARD_COLORS.BLUE]: {
    actionType: 'color1',
    intent: 'tertiary'
  },
  [BONUS_CARD_COLORS.ORANGE]: {
    actionType: 'color2',
    intent: 'tertiary'
  },
  [BONUS_CARD_COLORS.GREEN]: {
    actionType: 'color4',
    intent: 'tertiary'
  }
} as const;

export const PROMO_CODE_ERROR_TEXT_LIST = {
  7: 'web.bonuses.promocode.error.notvalid',
  10: 'web.bonuses.promocode.error.bonushunter'
} as const;
