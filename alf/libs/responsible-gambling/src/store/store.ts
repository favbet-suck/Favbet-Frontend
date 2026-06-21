import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import type { ResponsibleGamblingState } from '../types';
import {
  limitInitialState,
  limitsDataInitialState,
  STORE_PROPS
} from './constants';

const initialState: ResponsibleGamblingState = {
  [STORE_PROPS.BET_LIMIT]: limitInitialState,
  [STORE_PROPS.LOSS_LIMIT]: limitInitialState,
  [STORE_PROPS.DEPOSIT_LIMIT]: limitInitialState,
  [STORE_PROPS.LIMITS_DATA]: limitsDataInitialState,
  [STORE_PROPS.GAME_ACTIVITY_MULTI_PERIOD_LIMIT]: limitInitialState,
  [STORE_PROPS.DEPOSIT_MULTI_PERIOD_LIMIT]: limitInitialState
};

export const useResponsibleGamblingStore =
  createHookStore<ResponsibleGamblingState>(
    STORE_NAMES.RESPONSIBLE_GAMBLING,
    initialState
  );
