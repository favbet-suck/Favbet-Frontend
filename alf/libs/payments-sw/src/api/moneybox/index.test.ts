import { standartPost as post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { getBalance, topUpBalance, withdraw } from './index';

jest.mock('@namespace/helpers', () => ({
  standartPost: jest.fn()
}));

const postMock = jest.mocked(post);

describe('getBalance', () => {
  const mockResponse = { data: 100 };

  it('should fetch balance correctly', async () => {
    postMock.mockResolvedValue(mockResponse);

    await getBalance();

    expect(postMock).toHaveBeenCalledWith(apiRoutes.getBalance(), {});
  });
});

describe('topUpBalance', () => {
  const mockResponse = { data: 100 };

  it('should call post with correct data for topUpBalance', async () => {
    const requestData = { amount: 50 };

    postMock.mockResolvedValue(mockResponse);

    await topUpBalance(requestData);

    expect(postMock).toHaveBeenCalledWith(
      apiRoutes.topUpBalance(),
      requestData
    );
  });
});

describe('withdraw', () => {
  const mockResponse = { data: 100 };

  it('should call post with correct data for withdraw', async () => {
    const requestData = { amount: 30 };

    postMock.mockResolvedValue(mockResponse);

    await withdraw(requestData);

    expect(postMock).toHaveBeenCalledWith(apiRoutes.withdraw(), requestData);
  });
});
