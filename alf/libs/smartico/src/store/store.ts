import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { SmarticoState } from '../types';

export const initialState: SmarticoState = {
  inboxMessagesCount: 0
};

export const useSmarticoStore = createHookStore(
  STORE_NAMES.SMARTICO,
  initialState
);
