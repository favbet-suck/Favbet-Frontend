import { asyncAttempt, camelizeKeys, postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { checkPhone } from '.';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  camelizeKeys: jest.fn(),
  postAsJson: jest.fn()
}));

describe('checkPhone', () => {
  const mockPhone = '+380962345068';

  it('should return correct data for success', async () => {
    const mockResponse = {
      status: 'success',
      data: {}
    };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockResponse]);
    const result = await checkPhone(mockPhone);
    const expected = { error: false };

    expect(result).toEqual(expected);
  });

  it('should call "asyncAttempt" with correct params', async () => {
    const mockSuccess = { status: 'success', data: {} };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockSuccess]);

    await checkPhone(mockPhone);

    const expectedParam = {
      url: apiRoutes.checkPhone,
      body: {
        phone_number: mockPhone
      }
    };

    expect(asyncAttempt).toHaveBeenCalledWith(postAsJson, expectedParam);
  });

  it('should return correct data for failure', async () => {
    const mockError = { errorCode: 'pds_1509', status: 'error' };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([mockError]);
    (camelizeKeys as jest.Mock).mockReturnValueOnce({
      status: 'error',
      errorCode: 'pds_1509'
    });

    const result = await checkPhone(mockPhone);
    const expected = { error: true, errorCode: 'pds_1509' };

    expect(result).toEqual(expected);
  });
});
