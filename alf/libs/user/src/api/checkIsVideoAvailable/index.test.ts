import { camelizeKeys } from 'humps';
import { asyncAttempt, postAsJson, validateScheme } from '@namespace/helpers';
import { responseSchema } from './schemas';
import { checkIsVideoAvailable } from '.';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn(),
  asyncAttempt: jest.fn(),
  validateScheme: jest.fn()
}));

describe('checkIsVideoAvailable', () => {
  const mockedPostAsJson = postAsJson as jest.Mock;
  const mockedCamelizeKeys = camelizeKeys as jest.Mock;
  const mockedAsyncAttempt = asyncAttempt as jest.Mock;
  const mockResponse = {
    status: 'success',
    data: {
      permitted: true
    }
  };
  const userId = 123;

  it('should validate the response schema', async () => {
    mockedAsyncAttempt.mockImplementationOnce(
      jest.fn().mockResolvedValueOnce([null, mockResponse])
    );

    await checkIsVideoAvailable(userId);

    expect(validateScheme).toHaveBeenLastCalledWith(
      responseSchema,
      mockResponse
    );
  });

  it('should call checkIsVideoAvailable', async () => {
    mockedAsyncAttempt.mockResolvedValueOnce([null, mockResponse]);
    mockedPostAsJson.mockResolvedValue(true);
    mockedCamelizeKeys.mockImplementation(jest.fn().mockReturnValue(true));

    await checkIsVideoAvailable(userId);

    expect(mockedAsyncAttempt).toHaveBeenCalledWith(
      postAsJson,
      expect.objectContaining({
        url: '/service/fin_engine/v1/video_permission/check',
        body: {},
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'x-user-id': '123'
        })
      })
    );
  });
});
