import { minLengthAndCheckPhoneAsync } from './index';
import minLengthAndCheckPhone from './minLengthAndCheckPhone';

jest.mock('./minLengthAndCheckPhone', () => jest.fn(() => Promise.resolve({})));

describe('libs/validators/minLengthAndCheckPhoneAsync', () => {
  it('should call "minLengthAndCheckPhone" with correct params', async () => {
    const LENGTH = 2;
    const MESSAGE = 'validators.minLengthValidator';
    const mockMapper = jest.fn((v) => v);
    const VALUE = 'random-value';
    const options = {
      length: LENGTH,
      message: MESSAGE,
      mapper: mockMapper
    };

    const validator = minLengthAndCheckPhoneAsync(options);

    await validator(VALUE);

    const data = {
      length: LENGTH,
      message: MESSAGE,
      value: mockMapper(VALUE)
    };

    expect(minLengthAndCheckPhone).toHaveBeenNthCalledWith(1, data);
  });
});
