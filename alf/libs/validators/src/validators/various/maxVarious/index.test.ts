import { maxVarious } from './index';

describe('@alf/validators/maxVarious', () => {
  const defaultMessage = 'validators.maxValidator';

  it('should return object with default params', () => {
    const value = 'test';

    const result = maxVarious(value, defaultMessage, []);

    const expectResult = {
      max: {
        value,
        message: [defaultMessage, value]
      }
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = 'test';
    const message = 'custom message';

    const result = maxVarious(value, message, []);

    const expectResult = {
      max: {
        value,
        message: [message, value]
      }
    };

    expect(result).toEqual(expectResult);
  });

  it('should not add value to message if withValue === false', () => {
    const value = 'test';
    const message = 'custom message';

    const params = [{ withValue: false }];

    const result = maxVarious(value, message, params);

    const expectedResult = {
      max: {
        value,
        message: [message, ...params]
      }
    };

    expect(result).toEqual(expectedResult);
  });

  it('should add value to message if withValue === true', () => {
    const value = 'test';
    const message = 'custom message';

    const params = [{ withValue: true }];

    const result = maxVarious(value, message, params);

    const expectedResult = {
      max: {
        value,
        message: [message, value, ...params]
      }
    };

    expect(result).toEqual(expectedResult);
  });
});
