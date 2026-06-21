import { ValidateFunction } from '../../../core';
import { cardTypeVarious } from '../../various/cardTypeVarious';
import { luhnVarious } from '../../various/luhnVarious';

type MatchFoundFunciton = (items: number[], value: string) => boolean;

const matchFound: MatchFoundFunciton = (items, value) =>
  items.some((num) => {
    const numAsString = num.toString();
    const partToMatch = value.toString().substring(0, numAsString.length);

    return partToMatch === numAsString;
  });

export const binCardNumberValidate: ValidateFunction<[number[], number[]]> = (
  value,
  digitLimits = [16],
  cardBIN = []
) => {
  const cardNumber = value.replace(/\D/g, '');

  if (
    !luhnVarious(cardNumber) ||
    !cardTypeVarious(cardNumber) ||
    !digitLimits.includes(cardNumber.length)
  ) {
    return 'validators.creditCardValidator';
  }

  if (!matchFound(cardBIN, cardNumber)) {
    return 'web.balance.sw.forms.cardBINsportBank';
  }

  return true;
};
