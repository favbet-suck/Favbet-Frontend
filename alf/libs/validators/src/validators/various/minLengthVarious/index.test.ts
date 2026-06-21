import { minLengthVarious } from './index';

describe('minLengthVarious', () => {
  const defaultMessage = 'validators.minLengthValidator';

  it('should return object with default params', () => {
    const value = 'test';

    const result = minLengthVarious(value, defaultMessage);

    const expectResult = {
      minLength: {
        value,
        message: [defaultMessage, value]
      }
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = 'test';
    const message = 'custom message';

    const result = minLengthVarious(value, message);

    const expectResult = {
      minLength: {
        value,
        message: [message, value]
      }
    };

    expect(result).toEqual(expectResult);
  });
});
