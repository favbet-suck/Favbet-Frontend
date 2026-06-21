import { rePatterns as patterns } from '../../../patterns';
import { emailPattern } from './index';

describe('util-validators/emailPattern', () => {
  it('should return object with default params', () => {
    const value = patterns.email;
    const message = 'validators.emailFormatValidator';
    const result = emailPattern();
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = patterns.email;
    const message = 'custom message';
    const result = emailPattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
