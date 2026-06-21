import { progressBarStates } from '@namespace/bonuses';

export const PROGRESS_BAR_STATES_COLORS = {
  [progressBarStates.ACTIVE]: 'accent_color_2',
  [progressBarStates.DISABLED]: 'accent_color_2',
  [progressBarStates.NOT_ACTIVE]: 'accent_color_2',
  [progressBarStates.EXPIRED]: 'accent_color_2',
  [progressBarStates.COMPLETED]: 'accent_color_2'
};

export const BONUS_CARD_COLORS = {
  BLUE: 'blue',
  GREEN: 'green',
  ORANGE: 'orange'
};

export const CARD_COLOR_TO_THEME_COLOR = {
  [BONUS_CARD_COLORS.BLUE]: 'po_txt_color_1',
  [BONUS_CARD_COLORS.ORANGE]: 'po_txt_color_1',
  [BONUS_CARD_COLORS.GREEN]: 'po_txt_color_1'
};
export const CARD_COLOR_TO_ACTION_BTN_PROPS = {
  [BONUS_CARD_COLORS.BLUE]: {
    actionType: 'color1',
    intent: 'tertiary'
  },
  [BONUS_CARD_COLORS.ORANGE]: {
    actionType: 'color3',
    intent: 'tertiary'
  },
  [BONUS_CARD_COLORS.GREEN]: {
    actionType: 'color4',
    intent: 'tertiary'
  }
};

export const PROMO_CODE_ERROR_TEXT_LIST = {
  7: 'web.bonuses.promocode.error.notvalid',
  10: 'web.bonuses.promocode.error.bonushunter'
};

export const BONUS_FREESPIN_TYPES = ['casino'];
