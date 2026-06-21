export interface StepperState {
  activeStep: string | number;
  success: boolean;
  error: boolean;
  errorCode: string | number;
  formData: Record<string, unknown>;
  errorFields: Array<{ key: string; message: string }>;
}
