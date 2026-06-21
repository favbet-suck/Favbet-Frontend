// import { rePatterns } from '../../../patterns';
import { amountValidate } from './index';

// // mock rePatterns if necessary
// jest.mock('../../../patterns', () => ({
//   rePatterns: {
//     onlyNumbers: /^[0-9]+$/,
//     numbersWithComma: /^[0-9]+([.,][0-9]+)?$/,
//   },
// }));

describe('amountValidate', () => {
  const minAmount = 10;
  const maxAmount = 100;
  const minAmountMessage = 'too small';
  const maxAmountMessage = 'too large';

  it('returns error message if value does not match integer pattern', () => {
    const result = amountValidate(
      'abc',
      true,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe('web.payment.paymentAmount.onlyDigitsError');
  });

  it('returns error message if value does not match decimal pattern', () => {
    const result = amountValidate(
      'abc',
      false,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe('web.payment.paymentAmount.error');
  });

  it('returns minAmountMessage if value is smaller than min', () => {
    const result = amountValidate(
      '5',
      true,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe(minAmountMessage);
  });

  it('returns maxAmountMessage if value is bigger than max', () => {
    const result = amountValidate(
      '150',
      true,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe(maxAmountMessage);
  });

  it('returns requiredValidator if value is 0', () => {
    const result = amountValidate('0', true);
    expect(result).toBe('validators.requiredValidator');
  });

  it('returns true if value is within range and valid integer', () => {
    const result = amountValidate(
      '50',
      true,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe(true);
  });

  it('accepts decimal values with comma when isIntegers=false', () => {
    const result = amountValidate(
      '12,5',
      false,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe(true);
  });

  it('accepts decimal values with dot when isIntegers=false', () => {
    const result = amountValidate(
      '12.5',
      false,
      minAmount,
      minAmountMessage,
      maxAmount,
      maxAmountMessage
    );
    expect(result).toBe(true);
  });

  it('handles default parameters (value defaults to empty string)', () => {
    const result = amountValidate('');
    expect(result).toBe('web.payment.paymentAmount.onlyDigitsError');
  });
});
