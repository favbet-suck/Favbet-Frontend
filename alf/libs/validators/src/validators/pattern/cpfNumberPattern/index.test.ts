import { rePatterns as patterns } from '../../../patterns';
import { cpfNumberPattern } from './index';

describe('util-validators/cpfNumberPattern', () => {
  it('should return object with default params', () => {
    const value = patterns.cpfNumber;
    const message = 'balance.deposit.form.cpfn.error';
    const result = cpfNumberPattern();
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = patterns.cpfNumber;
    const message = 'custom message';
    const result = cpfNumberPattern(message);
    const expectResult = {
      value,
      message
    };

    expect(result).toEqual(expectResult);
  });
});
