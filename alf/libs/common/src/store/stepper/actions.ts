import type { BaseStore } from '@namespace/helpers-store';
import type { StepperState } from './types/types';
import { initialState } from './store';

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<StepperState>) => ({
  SET_STEP: (step: string | number) => {
    setState({ activeStep: step });
  },

  SET_FORM_DATA: (data: Record<string, unknown>) => {
    setState((state) => ({
      formData: {
        ...state.formData,
        ...data
      }
    }));
  },

  SET_SUCCESS: () => {
    setState({ success: true, error: false });
  },

  SET_ERROR: (payload: { errorCode: string | number }) => {
    setState({
      errorCode: payload.errorCode,
      success: false,
      error: true
    });
  },

  SET_ERROR_CODE: (
    errorCode: string | number,
    error: boolean | undefined = false
  ) => {
    setState({ errorCode, error });
  },

  GO_NEXT_STEP: (data: { activeStep: number } & Record<string, unknown>) => {
    setState((state) => ({
      activeStep: Number(state.activeStep) + 1,
      formData: { ...state.formData, ...data },
      errorCode: ''
    }));
  },

  GO_PREV_STEP: (data: { activeStep: number } & Record<string, unknown>) => {
    setState((state) => ({
      activeStep: Number(state.activeStep) - 1,
      formData: { ...state.formData, ...data },
      errorCode: ''
    }));
  },

  GO_FIRST_STEP: (data: Record<string, unknown> = {}) => {
    const state = getState();
    setState({
      activeStep: 1,
      formData: { ...state.formData, ...data },
      errorCode: ''
    });
  },

  GO_TO_STEP: (
    step: number = 1,
    formData: Record<string, unknown> = {},
    errorFields:
      | Array<{ key: string; message: string }>
      | Record<string, string> = []
  ) => {
    const state = getState();
    const normalizedErrors = Array.isArray(errorFields)
      ? errorFields
      : Object.entries(errorFields).map(([key, message]) => ({
          key,
          message
        }));

    setState({
      activeStep: step,
      formData: { ...state.formData, ...formData },
      errorFields: normalizedErrors
    });
  },

  RESET_STEPPER: () => {
    setState(initialState);
  }
});
