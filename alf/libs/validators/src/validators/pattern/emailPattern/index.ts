import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const emailPattern: PatternFunction = (
  message = 'validators.emailFormatValidator'
) => ({
  value: rePatterns.email,
  message
});
