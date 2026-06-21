import { createDynamicHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { actionsCreator } from './actions';
import { initialState } from './store';

export const {
  Context: FiltersContext,
  Provider: FiltersProvider,
  useCtxStore: useFiltersCtxStore,
  useCtxActions: useFiltersCtxActions
} = createDynamicHookStore({
  storeName: STORE_NAMES.FILTERS_STORE,
  initialState,
  actionsCreator
});
