import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const multiple10Pattern: PatternFunction = (
  message = 'validators.multiple10Pattern'
) => ({
  value: rePatterns.multiple10,
  message
});
