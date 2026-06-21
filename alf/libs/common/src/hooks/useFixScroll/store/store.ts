import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import type { FixScrollState } from './types';

const initialState: FixScrollState = {
  layers: []
};

export const useFixScrollStore = createHookStore<FixScrollState>(
  STORE_NAMES.FIX_SCROLL,
  initialState
);
