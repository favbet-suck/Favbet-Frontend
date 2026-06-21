import {
  createHookStore,
  createUseSelector,
  STORE_NAMES
} from '@namespace/helpers-store';
import { BetslipStore } from './types/store';
import { initialBetslipState } from './constants';

export const useBetslipStore = createHookStore<BetslipStore>(
  STORE_NAMES.BETSLIP,
  initialBetslipState
);

export const useBetslipSelector = createUseSelector(useBetslipStore);
