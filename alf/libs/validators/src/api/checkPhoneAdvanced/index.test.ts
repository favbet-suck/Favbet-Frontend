import { asyncAttempt, camelizeKeys } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { SuccessResponse } from './types';
import { checkPhoneAdvanced } from '.';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  camelizeKeys: jest.fn(),
  standartPost: jest.fn()
}));

jest.mock('../apiRoutes', () => ({
  __esModule: true,
  default: { checkPhoneAdvanced: '/mock/check-phone-advanced' }
}));

describe('checkPhoneAdvanced', () => {
  const mockPhone = '+1234567890';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return correct data for success', async () => {
    const mockSuccess: SuccessResponse = { status: 'success' };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockSuccess]);

    const result = await checkPhoneAdvanced(mockPhone);
    const expected = { error: false };

    expect(result).toEqual(expected);
  });

  it('should call "asyncAttempt" with correct params', async () => {
    const mockSuccess: SuccessResponse = { status: 'success' };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockSuccess]);

    await checkPhoneAdvanced(mockPhone);

    const expectedParam1 = expect.any(Function);
    const expectedParam2 = apiRoutes.checkPhoneAdvanced;
    const expectedParam3 = { phone_number: mockPhone };

    expect(asyncAttempt).toHaveBeenCalledWith(
      expectedParam1,
      expectedParam2,
      expectedParam3
    );
  });

  it('should return correct data for failure', async () => {
    const mockError = { errorCode: '1509', status: 'error' };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([mockError]);
    (camelizeKeys as jest.Mock).mockReturnValueOnce({ errorCode: '1509' });

    const result = await checkPhoneAdvanced(mockPhone);
    const expected = { error: true, errorCode: '1509' };

    expect(result).toEqual(expected);
  });
});
