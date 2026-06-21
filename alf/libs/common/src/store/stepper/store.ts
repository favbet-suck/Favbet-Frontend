import type { StepperState } from './types/types';

export const initialState: StepperState = {
  activeStep: 1,
  success: false,
  error: false,
  errorCode: '',
  formData: {},
  errorFields: []
};
