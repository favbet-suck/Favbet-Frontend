import { createDynamicHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { actionsCreator } from './actions';
import { initialState } from './store';

export const {
  Context: StepperContext,
  Provider: StepperProvider,
  useCtxStore: useStepperCtxStore,
  useCtxActions: useStepperCtxActions
} = createDynamicHookStore({
  storeName: STORE_NAMES.STEPPER,
  initialState,
  actionsCreator
});
