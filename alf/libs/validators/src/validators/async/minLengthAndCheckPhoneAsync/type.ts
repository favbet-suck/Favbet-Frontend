import { AsyncValidatorValidate } from '../../../core/types/async';

export type MinLengthAndCheckPhoneAsyncFunction = (
  value: unknown,
  length: number,
  message?: string,
  mapper?: (arg: unknown) => void
) => AsyncValidatorValidate<string>;
