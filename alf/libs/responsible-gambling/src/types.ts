import { DateTime } from 'luxon';
import { ValueOf } from '@namespace/helpers';
import type { UserLimitPeriod } from './components/Limits/types';
import type { STORE_PROPS } from './store/constants';
import {
  commandsActionsMap,
  LIMIT_TYPES,
  REST_API_LIMIT_TYPES
} from './constants';

export type LIMIT_TYPE_VALUES = ValueOf<typeof LIMIT_TYPES>;
export type MAIN_TYPES = Exclude<
  LIMIT_TYPE_VALUES,
  'max_deposit' | 'game_activity'
>;
export type LimitActionTypes = keyof typeof commandsActionsMap;
export type REST_LIMIT_TYPE_KEYS = keyof typeof REST_API_LIMIT_TYPES;
export type REST_LIMIT_TYPE_VALUES = ValueOf<typeof REST_API_LIMIT_TYPES>;
export type REST_LIMIT_RESPONSE_KEYS =
  | 'exclusionTracking'
  | 'maxBet'
  | 'maxDeposit'
  | 'maxLoss'
  | 'gameActivity'
  | 'reportInterval'
  | 'depositMultiPeriod'
  | 'gameActivityMultiPeriod';

export type ParseRestApiResponseData = {
  [key in REST_LIMIT_RESPONSE_KEYS]: unknown;
};

export type GamblingBlockType =
  | 'limits'
  | 'realityCheck'
  | 'exclusionLimit'
  | 'gamingActivity';

export type GamblingBlock = {
  title: string;
  description: string[];
  link: string;
};

export type LimitStateItem = {
  activeSince?: string | number | null;
  activeTill?: string | number | null;
  id?: string | number | null;
  amount?: number | string;
  availableAmount?: number | string;
  period?: string | number;
  periodEndDt?: string | number | null;
};

export type LimitState = {
  isLoaded: boolean;
  isSaving: boolean;
  current: LimitStateItem | null;
  isFormEnabled: boolean;
  isEdit: boolean;
  isFutureLimitEdit: boolean;
  isShowFuture: boolean;
  future?: LimitStateItem | null;
};

export type LimitsDataState = {
  isLoaded: boolean;
  isLoading: boolean;
  [LIMIT_TYPES.SELF_EXCLUSION]: Partial<UserLimitPeriod[]> | object;
  [LIMIT_TYPES.REALITY_CHECK]: Partial<UserLimitPeriod[]> | object;
};

export type ResponsibleGamblingState = {
  [STORE_PROPS.BET_LIMIT]: LimitState;
  [STORE_PROPS.LOSS_LIMIT]: LimitState;
  [STORE_PROPS.DEPOSIT_LIMIT]: LimitState;
  [STORE_PROPS.LIMITS_DATA]: LimitsDataState;
  [STORE_PROPS.GAME_ACTIVITY_MULTI_PERIOD_LIMIT]: LimitState;
  [STORE_PROPS.DEPOSIT_MULTI_PERIOD_LIMIT]: LimitState;
};

export type ResponsibleGamblingLimitKey = Exclude<
  keyof ResponsibleGamblingState,
  typeof STORE_PROPS.LIMITS_DATA
>;

export type DateHelper = {
  getDateTime: (input?: { date: number }) => DateTime;
};

export type FormatOptions = {
  f: DateHelper;
  format: string;
};
