import { requiredVarious } from './index';

describe('util-validators/requiredVarious', () => {
  const DEFAULT_VALUE = 'validators.requiredValidator';

  it('should call correctly with default value', () => {
    const expected = { required: DEFAULT_VALUE };

    const result = requiredVarious(DEFAULT_VALUE);

    expect(result).toEqual(expected);
  });

  it('should call correctly with custom value', () => {
    const value = 'custom text';
    const expected = { required: value };

    const result = requiredVarious(value);

    expect(result).toEqual(expected);
  });
});
