import { docRequestedValidate } from './index';

describe('libs/validators/src/validators/docRequestedValidate', () => {
  const DEFAULT_MESSAGE = 'validators.docRequestedValidator';

  it('should return true for match', () => {
    const VALUE = 'random-value';

    const options = [{ value: VALUE, hasNtf: false }];

    const result = docRequestedValidate(VALUE, options, DEFAULT_MESSAGE);

    expect(result).toBe(true);
  });

  it('should return message for match', () => {
    const VALUE = 'random-value';
    const MESSAGE = 'random-message';

    const options = [{ value: VALUE, hasNtf: true }];

    const result = docRequestedValidate(VALUE, options, MESSAGE);

    expect(result).toBe(MESSAGE);
  });

  it('should return true when option does not match', () => {
    const VALUE = 'random-value';
    const MESSAGE = 'random-message';

    const options = [{ value: VALUE, hasNtf: true }];

    const result = docRequestedValidate('VALUE', options, MESSAGE);

    expect(result).toBe(true);
  });
});
