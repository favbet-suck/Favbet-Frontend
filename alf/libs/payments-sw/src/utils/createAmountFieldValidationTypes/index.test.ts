import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { createAmountFieldValidationTypes } from './index';

describe('createAmountFieldValidationTypes', () => {
  it('returns REQUIRED and AMOUNT validation types', () => {
    const result = createAmountFieldValidationTypes({
      isIntegers: true,
      minAmount: 10,
      minAmountMessage: 'min-error',
      maxAmount: 100,
      maxAmountMessage: 'max-error'
    });

    const expected = [
      FORM_VALIDATION_TYPES.REQUIRED,
      {
        type: FORM_VALIDATION_TYPES.AMOUNT,
        parameters: [true, 10, 'min-error', 100, 'max-error']
      }
    ];

    expect(result).toEqual(expected);
  });

  it('keeps parameters order', () => {
    const result = createAmountFieldValidationTypes({
      isIntegers: false,
      minAmount: 5,
      minAmountMessage: 'min-msg',
      maxAmount: 50,
      maxAmountMessage: 'max-msg'
    });

    const expected = {
      type: FORM_VALIDATION_TYPES.AMOUNT,
      parameters: [false, 5, 'min-msg', 50, 'max-msg']
    };

    expect(result[1]).toEqual(expected);
  });

  it('omits REQUIRED when isRequired is false', () => {
    const result = createAmountFieldValidationTypes({
      isRequired: false,
      isIntegers: true,
      minAmount: 1,
      minAmountMessage: 'min',
      maxAmount: 2,
      maxAmountMessage: 'max'
    });

    const expected = [
      {
        type: FORM_VALIDATION_TYPES.AMOUNT,
        parameters: [true, 1, 'min', 2, 'max']
      }
    ];

    expect(result).toEqual(expected);
  });
});
