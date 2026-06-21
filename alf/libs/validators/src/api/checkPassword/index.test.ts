import { asyncAttempt, postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { checkPassword } from '.';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  camelizeKeys: jest.fn(),
  postAsJson: jest.fn()
}));

describe('checkPassword', () => {
  const mockPassword = 'Test123';
  const mockEmail = 'test@example.com';
  it('should return { error: false } on success', async () => {
    const mockSuccess = { status: 'success', data: {} };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockSuccess]);
    const result = await checkPassword({
      password: mockPassword,
      email: mockEmail
    });
    const expected = { error: false };

    expect(result).toEqual(expected);
  });
  it('should call "asyncAttempt" with correct params', async () => {
    const mockSuccess = { status: 'success' };

    (asyncAttempt as jest.Mock).mockResolvedValueOnce([null, mockSuccess]);

    await checkPassword({ password: mockPassword, email: mockEmail });

    const expectedParam = {
      url: apiRoutes.checkPassword,
      body: {
        password: mockPassword,
        email: mockEmail
      }
    };

    expect(asyncAttempt).toHaveBeenCalledWith(postAsJson, expectedParam);
  });
});
