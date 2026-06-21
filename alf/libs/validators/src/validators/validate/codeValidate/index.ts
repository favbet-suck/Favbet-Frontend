import { ValidateFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const codeValidate: ValidateFunction<
  [string, string, string | RegExp]
> = (value, message = 'validators.numberFormatPattern', maskChar) => {
  const cleanValue = value.replaceAll(maskChar, '');

  if (cleanValue.length > 5) {
    return `validators.maxLengthValidator {${5}}`;
  }

  if (cleanValue.length < 5) {
    return `validators.minLengthValidator {${5}}`;
  }

  return cleanValue.match(rePatterns.onlyNumbers) ? true : message;
};
