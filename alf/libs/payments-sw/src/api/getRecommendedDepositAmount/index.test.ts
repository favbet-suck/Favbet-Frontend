import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { getRecommendedDepositAmount } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn()
}));

const postMock = jest.mocked(post);

describe('getRecommendedDepositAmount', () => {
  const mockResponse = { some_key: 'value' };

  it('should call post with the correct API route', async () => {
    postMock.mockResolvedValueOnce(mockResponse);

    await getRecommendedDepositAmount();

    expect(postMock).toHaveBeenCalledWith(apiRoutes.userInfo);
  });
});
