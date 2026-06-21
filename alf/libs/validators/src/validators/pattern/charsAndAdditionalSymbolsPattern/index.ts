import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const charsAndAdditionalSymbolsPattern: PatternFunction = (
  message = 'validators.charsAndAdditionalSymbols'
) => ({
  value: rePatterns.charsAndAdditionalSymbols,
  message
});
