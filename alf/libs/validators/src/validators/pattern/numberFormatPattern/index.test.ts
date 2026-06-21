import { rePatterns as patterns } from '../../../patterns';
import { numberFormatPattern } from './index';

describe('@alf/validators/numberFormatPattern', () => {
  it('should return object with default params', () => {
    const value = patterns.onlyNumbers;
    const message = 'validators.numberFormatPattern';
    const result = numberFormatPattern();
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = patterns.onlyNumbers;
    const message = 'custom message';
    const result = numberFormatPattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
