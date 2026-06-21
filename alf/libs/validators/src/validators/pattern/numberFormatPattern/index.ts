import { PatternFunction } from '../../../core/types/pattern';
import { rePatterns } from '../../../patterns';

export const numberFormatPattern: PatternFunction = (
  message = 'validators.numberFormatPattern'
) => ({
  value: rePatterns.onlyNumbers,
  message
});
