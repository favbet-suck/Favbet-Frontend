import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const ifcCodePattern: PatternFunction = (
  message = 'validators.ifcCodeFormatValidator'
) => ({
  value: rePatterns.ifcCode,
  message
});
