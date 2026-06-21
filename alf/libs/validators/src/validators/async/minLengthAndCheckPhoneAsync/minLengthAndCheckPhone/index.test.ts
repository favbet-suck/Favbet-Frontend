import { checkPhone } from '../../../../api';
import minLengthAndCheckPhone, { TypeMinLengthCheckArgs } from './index';

jest.mock('../../../../api', () => ({
  checkPhone: jest.fn()
}));

const checkPhoneMock = checkPhone as jest.Mock;

describe('libs/validators/minLengthAndCheckPhone', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call "checkPhone" for long enough value', () => {
    const VALUE = 'random';

    const data = {
      length: 2,
      value: VALUE
    };

    minLengthAndCheckPhone(data as unknown as TypeMinLengthCheckArgs);

    expect(checkPhoneMock).toHaveBeenNthCalledWith(1, VALUE);
  });

  it('should throws an error for too short value', () => {
    const VALUE = 'random';
    const MESSAGE = 'random-message';

    const data: { length: number; value: string; message: string } = {
      length: 7,
      value: VALUE,
      message: MESSAGE
    };

    const result = () => {
      minLengthAndCheckPhone(data);
    };

    expect(result).toThrow(MESSAGE);
  });

  it('should throws an error with valid "displayMessage" for too short value', () => {
    const VALUE = 'random';
    const MESSAGE = 'random-message';

    const data: { length: number; value: string; message: string } = {
      length: 7,
      value: VALUE,
      message: MESSAGE
    };

    let thrownError: { displayMessage?: string } | undefined;

    try {
      minLengthAndCheckPhone(data);
    } catch (e: unknown) {
      thrownError = e as { displayMessage?: string };
    }

    expect(thrownError?.displayMessage).toBe(MESSAGE);
  });
});
