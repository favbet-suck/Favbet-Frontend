import { rePatterns as patterns } from '../../../patterns';
import { phoneNumberPattern } from './index';

describe('@alf/validators/phoneNumberPattern', () => {
  it('should return object with default params', () => {
    const value = patterns.phoneNumber;
    const message = 'validators.phoneNumberFormatValidator';
    const result = phoneNumberPattern();
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = patterns.phoneNumber;
    const message = 'custom message';
    const result = phoneNumberPattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
