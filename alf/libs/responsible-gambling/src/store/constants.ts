import { limitsDefaultValues } from '../components/Limits/constants';
import { LIMIT_TYPES } from '../constants';

export const STORE_PROPS = {
  BET_LIMIT: 'betLimit',
  LOSS_LIMIT: 'lossLimit',
  DEPOSIT_LIMIT: 'depositLimit',
  LIMITS_DATA: 'limitsData',
  DEPOSIT_MULTI_PERIOD_LIMIT: 'depositMultiPeriod',
  GAME_ACTIVITY_MULTI_PERIOD_LIMIT: 'gameActivityMultiPeriod'
} as const;

export const limitInitialState = {
  isLoaded: false,
  isSaving: false,
  current: {
    activeSince: null,
    activeTill: null,
    id: null,
    amount: limitsDefaultValues.amount,
    period: limitsDefaultValues.period,
    availableAmount: limitsDefaultValues.availableAmount,
    periodEndDt: limitsDefaultValues.periodEndDt,
    data: limitsDefaultValues.data
  },
  isFormEnabled: false,
  isEdit: false,
  isFutureLimitEdit: false,
  isShowFuture: false
} as const;

export const limitsDataInitialState = {
  isLoaded: false,
  isLoading: false,
  [LIMIT_TYPES.SELF_EXCLUSION]: {},
  [LIMIT_TYPES.REALITY_CHECK]: {},
  [LIMIT_TYPES.DEPOSIT_MULTI_PERIOD]: {},
  [LIMIT_TYPES.GAME_ACTIVITY_MULTI_PERIOD]: {}
} as const;
