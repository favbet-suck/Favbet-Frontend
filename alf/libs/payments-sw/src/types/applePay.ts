import { APPLE_PAY_SCRIPT_INJECTION_STATUSES } from '../store';

export type ApplePayScriptInjectionStatus =
  (typeof APPLE_PAY_SCRIPT_INJECTION_STATUSES)[keyof typeof APPLE_PAY_SCRIPT_INJECTION_STATUSES];
