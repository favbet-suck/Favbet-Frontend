import type { FiltersState } from './types';

export const initialState: FiltersState = {
  currentFilterData: {},
  appliedFilterData: {},
  changesCountFromInitial: 0,
  isChangedSinceApplied: false
};
