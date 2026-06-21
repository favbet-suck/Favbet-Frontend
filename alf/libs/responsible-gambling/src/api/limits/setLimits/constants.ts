import { invertObjectSafely } from '@namespace/helpers';
import { LIMIT_TYPES } from '../../../constants';

export const BodyTypesByMainTypes = {
  [LIMIT_TYPES.SELF_EXCLUSION]: 'exclusion_tracking',
  [LIMIT_TYPES.BET_LIMIT]: 'max_bet',
  [LIMIT_TYPES.DEPOSIT_LIMIT]: 'max_deposit',
  [LIMIT_TYPES.LOSS_LIMIT]: 'max_loss',
  [LIMIT_TYPES.REALITY_CHECK]: 'account_tracking',
  [LIMIT_TYPES.GAME_ACTIVITY]: 'game_activity',
  [LIMIT_TYPES.DEPOSIT_MULTI_PERIOD]: 'deposit_multi_period',
  [LIMIT_TYPES.GAME_ACTIVITY_MULTI_PERIOD]: 'game_activity_multi_period'
} as const;

export const ResponseTypesByMainTypes = {
  [LIMIT_TYPES.SELF_EXCLUSION]: 'exclusion_tracking',
  [LIMIT_TYPES.BET_LIMIT]: 'max_bet',
  [LIMIT_TYPES.DEPOSIT_LIMIT]: 'max_deposit',
  [LIMIT_TYPES.LOSS_LIMIT]: 'max_loss',
  [LIMIT_TYPES.REALITY_CHECK]: 'report_interval',
  [LIMIT_TYPES.GAME_ACTIVITY]: 'game_activity',
  [LIMIT_TYPES.DEPOSIT_MULTI_PERIOD]: 'depositMultiPeriod',
  [LIMIT_TYPES.GAME_ACTIVITY_MULTI_PERIOD]: 'gameActivityMultiPeriod'
} as const;

export const InvertedResponseTypesByMainTypes = invertObjectSafely(
  ResponseTypesByMainTypes
);
