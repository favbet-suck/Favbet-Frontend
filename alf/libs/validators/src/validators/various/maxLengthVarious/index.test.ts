import { maxLengthVarious } from './index';

describe('maxLengthVarious', () => {
  const defaultMessage = 'validators.maxLengthValidator';

  it('should return object with default params', () => {
    const value = 'test';

    const result = maxLengthVarious(value, defaultMessage);

    const expectResult = {
      maxLength: {
        value,
        message: [defaultMessage, value]
      }
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = 'test';
    const message = 'custom message';

    const result = maxLengthVarious(value, message);

    const expectResult = {
      maxLength: {
        value,
        message: [message, value]
      }
    };

    expect(result).toEqual(expectResult);
  });
});
