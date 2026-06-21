import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';
import { acceptJackpotWin } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn()
}));

describe('acceptJackpotWin', () => {
  const jackpotId = 123;
  const apiResponse: IApiResponse<null> = { status: 'success', data: null };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call post with the correct URL', async () => {
    (post as jest.Mock).mockResolvedValueOnce(apiResponse);

    const result = await acceptJackpotWin(jackpotId);

    expect(post).toHaveBeenCalledWith(`/service/jackpot-v2/jackpots/accept`, {
      id: 123
    });
    expect(result).toEqual(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const error = new Error('Network Error');
    (post as jest.Mock).mockRejectedValueOnce(error);

    await expect(acceptJackpotWin(jackpotId)).rejects.toThrow('Network Error');
    expect(post).toHaveBeenCalledWith(`/service/jackpot-v2/jackpots/accept`, {
      id: 123
    });
  });
});
