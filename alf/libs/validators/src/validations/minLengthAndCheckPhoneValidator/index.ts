import { createAsync } from '../../core';
import { minLengthAndCheckPhoneAsync as minLengthAndCheckPhoneAsyncPure } from '../../validators/async/minLengthAndCheckPhoneAsync';

export const minLengthAndCheckPhoneValidator = (
  length: number,
  message: string,
  mapper: (v: unknown) => string
) => {
  const validatorFn = minLengthAndCheckPhoneAsyncPure({
    length,
    message,
    mapper
  });
  const validator = createAsync(validatorFn);

  return validator();
};
