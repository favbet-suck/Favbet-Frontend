import { rePatterns as patterns } from '../../../patterns';
import { charsAndAdditionalSymbolsPattern } from './index';

describe('validators/charsAndAdditionalSymbolsPattern', () => {
  it('should return object with default params', () => {
    const value = patterns.charsAndAdditionalSymbols;
    const message = 'validators.charsAndAdditionalSymbols';
    const result = charsAndAdditionalSymbolsPattern();
    const expected = {
      value,
      message
    };

    expect(result).toEqual(expected);
  });

  it('should return object with custom message', () => {
    const value = patterns.charsAndAdditionalSymbols;
    const message = 'random-message';
    const result = charsAndAdditionalSymbolsPattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
