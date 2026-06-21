import { isEmpty, isEqual } from 'lodash-es';
import { ValidateFunction } from './type';

export const compareValidate: ValidateFunction = (
  fieldValue,
  compareWith,
  message = 'validators.compareValidate',
  inverse = false
) => {
  const compareValue = compareWith();

  if (isEmpty(fieldValue) || isEmpty(compareValue)) {
    return true;
  }

  const equal = isEqual(fieldValue, compareValue);
  const result = inverse ? !equal : equal;

  return result || message;
};
