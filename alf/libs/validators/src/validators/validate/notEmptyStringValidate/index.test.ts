import { notEmptyStringValidate } from './index';

describe('libs/validators/notEmptyStringValidate', () => {
  it('should return true for valid title', () => {
    const VALUE = 'random-value';
    const result = notEmptyStringValidate(VALUE);

    expect(result).toBeTruthy();
  });

  it('should return message for invalid value', () => {
    const MESSAGE = 'random-message';
    const VALUE = '';
    const result = notEmptyStringValidate(VALUE, MESSAGE);

    expect(result).toBe(MESSAGE);
  });
});
