import { ValidateFunction } from '../../../core';

export const requiredDateInputValidator: ValidateFunction<[string]> = (
  value,
  message = 'validators.requiredValidator'
) => {
  if (!value) {
    return message;
  }

  const pattern = /^[^/]+\/[^/]+$/;

  return pattern.test(value) ? true : message;
};
