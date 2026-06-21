import { compositeValidator } from '../../validators';
import type { FormValidationMap } from './types';
import createValidationRules from '.';

jest.mock('../../validators', () => ({
  compositeValidator: jest.fn((validators: unknown) => ({
    composite: validators
  }))
}));

describe('libs/validators/src/utils/createValidationRules', () => {
  const mockFormValidationMap = {
    required: () => ({ required: true }),
    minLength: (length: number) => ({ minLength: length }),
    maxLength: (length: number) => ({ maxLength: length }),
    validateFn: () => ({
      validate: (value: unknown) => value
    })
  } as unknown as FormValidationMap;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return validation for a single validator string', () => {
    const types = ['required'];
    const result = createValidationRules(types, mockFormValidationMap);

    const expected = { required: true };

    expect(result).toEqual(expected);
  });

  it('should return validation for a single validator object', () => {
    const types = [{ type: 'minLength', parameters: [5] }];
    const result = createValidationRules(types, mockFormValidationMap);

    const expected = { minLength: 5 };

    expect(result).toEqual(expected);
  });

  it('should return combined validations for an array of validators', () => {
    const types = [[{ type: 'validateFn', parameters: [] }]];

    createValidationRules(types, mockFormValidationMap);

    const expected = [{ validate: expect.any(Function) }];

    expect(compositeValidator).toHaveBeenCalledWith(expected);
  });

  it('should skip unknown validator types', () => {
    const types = ['unknownType'];
    const result = createValidationRules(types, mockFormValidationMap);

    const expected = {};

    expect(result).toEqual(expected);
  });

  it('should handle empty types array', () => {
    const result = createValidationRules([], mockFormValidationMap);

    const expected = {};

    expect(result).toEqual(expected);
  });
});
