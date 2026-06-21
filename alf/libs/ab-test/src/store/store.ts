import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { ABTestState } from './types';

export const initialState: ABTestState = {
  feTests: {},
  abSegments: [],
  isSegmentsLoaded: false,
  abTests: []
};

export const useABTestStore = createHookStore<ABTestState>(
  STORE_NAMES.AB_TEST,
  initialState
);
