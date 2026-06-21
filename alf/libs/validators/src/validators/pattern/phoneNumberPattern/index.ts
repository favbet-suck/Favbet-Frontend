import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const phoneNumberPattern: PatternFunction = (
  message = 'validators.phoneNumberFormatValidator'
) => ({
  value: rePatterns.phoneNumber,
  message
});
