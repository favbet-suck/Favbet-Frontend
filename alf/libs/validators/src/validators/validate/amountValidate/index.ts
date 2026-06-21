import { rePatterns } from '../../../patterns';
import { AmountValidateFunction } from './type';

export const amountValidate: AmountValidateFunction = (
  value = '',
  isIntegers = true,
  minAmount,
  minAmountMessage = '',
  maxAmount,
  maxAmountMessage = ''
) => {
  const pattern = isIntegers
    ? rePatterns.onlyNumbers
    : rePatterns.numbersWithComma;

  const message = isIntegers
    ? 'web.payment.paymentAmount.onlyDigitsError'
    : 'web.payment.paymentAmount.error';

  if (!value.toString().match(pattern)) {
    return message;
  }

  const normalizedValue = String(value).replace(',', '.');
  const numberValue = parseFloat(normalizedValue);

  if (minAmount && numberValue < minAmount) {
    return minAmountMessage;
  }

  if (maxAmount && numberValue > maxAmount) {
    return maxAmountMessage;
  }

  if (numberValue === 0) {
    return 'validators.requiredValidator';
  }

  return true;
};
