import { Camelized } from 'humps';
import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';
import { IRealTimeWinsResponse, realTimeWins } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn()
}));

describe('realTimeWins', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  it('should call post with the correct endpoint with default parameters and return camelized data', async () => {
    const mockApiResponse: IApiResponse<Camelized<IRealTimeWinsResponse>> = {
      status: 'success',
      data: {
        items: [
          {
            amount: '100.00',
            currency: 'USD',
            internalGameId: 123,
            providerId: 456,
            userId: 'user123'
          }
        ]
      }
    };

    (post as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await realTimeWins({
      gameList: 'casino',
      limit: 15
    });

    expect(post).toHaveBeenCalledWith(
      '/service/suggester-games/suggester/v3/realtime-wins/get-wins',
      {
        game_list: 'casino',
        limit: 15
      }
    );

    expect(result).toEqual({
      status: 'success',
      data: {
        items: [
          {
            amount: '100.00',
            currency: 'USD',
            internalGameId: 123,
            providerId: 456,
            userId: 'user123'
          }
        ]
      }
    });
  });

  it('should use the provided limit and casinoType', async () => {
    const customLimit = 10;
    const customCasinoType = 'casinoLive';

    const mockApiResponse: IApiResponse<IRealTimeWinsResponse> = {
      status: 'success',
      data: {
        items: []
      }
    };

    (post as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await realTimeWins({
      limit: customLimit,
      gameList: customCasinoType
    });

    expect(post).toHaveBeenCalledWith(
      '/service/suggester-games/suggester/v3/realtime-wins/get-wins',
      {
        game_list: 'casinoLive',
        limit: 10
      }
    );

    expect(result).toEqual({
      status: 'success',
      data: {
        items: []
      }
    });
  });
});
