import { minVarious } from './index';

describe('@alf/util-validator/minVarious', () => {
  const defaultMessage = 'validators.minValidator';

  it('should return object with default params', () => {
    const value = 'test';

    const result = minVarious(value, defaultMessage);

    const expectResult = {
      min: {
        value,
        message: [defaultMessage, value]
      }
    };

    expect(result).toEqual(expectResult);
  });

  it('should return object with custom message', () => {
    const value = 'test';
    const message = 'custom message';

    const result = minVarious(value, message);

    const expectResult = {
      min: {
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

    const result = minVarious(value, message, params);

    const expectedResult = {
      min: {
        value,
        message: [message, ...params]
      }
    };

    expect(result).toEqual(expectedResult);
  });

  it('should add value to message if withValue === true', () => {
    const value = 'test';
    const message = 'custom message';

    const params = ['extra', 'params', { withValue: true }] as unknown as {
      withValue?: boolean;
    }[];

    const result = minVarious(value, message, params);

    const expectedResult = {
      min: {
        value,
        message: [message, value, ...params]
      }
    };

    expect(result).toEqual(expectedResult);
  });
});
