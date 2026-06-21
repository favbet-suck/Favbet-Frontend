import { requiredInputSelectValidate } from './index';

describe('libs/validators/requiredInputSelectValidate', () => {
  it('should return true for valid title', () => {
    const MESSAGE = 'random-message';
    const TITLE = 'random-title';
    const VALUE = { title: TITLE };
    const result = requiredInputSelectValidate(VALUE, MESSAGE);

    expect(result).toBeTruthy();
  });

  it('should return true for valid value', () => {
    const MESSAGE = 'random-message';
    const VALUE = { value: 'random-value' };
    const result = requiredInputSelectValidate(VALUE, MESSAGE);

    expect(result).toBeTruthy();
  });

  it('should return false for invalid values', () => {
    const MESSAGE = 'random-message';
    const result = requiredInputSelectValidate(undefined, MESSAGE);

    expect(result).toStrictEqual(MESSAGE);
  });
});
