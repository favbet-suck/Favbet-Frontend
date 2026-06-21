import { ValidateFunction } from '../../../core';
import { cardTypeVarious } from '../../various/cardTypeVarious';
import { luhnVarious } from '../../various/luhnVarious';

const startsWithPrefix = (value: string) => (prefix: string) =>
  value.startsWith(prefix);

export const creditCardNumberValidate: ValidateFunction<[string, number[]]> = (
  value,
  message = 'validators.creditCardValidator',
  digitLimits = [16],
  allowedPrefixes = []
) => {
  const cardNumber = value.replace(/\D/g, '');

  if (!digitLimits.includes(cardNumber.length)) {
    return message;
  }

  if (allowedPrefixes?.length) {
    const matches = allowedPrefixes.some(startsWithPrefix(cardNumber));
    if (!matches) {
      return message;
    }
  }

  if (!luhnVarious(cardNumber) || !cardTypeVarious(cardNumber)) {
    return message;
  }

  return true;
};
