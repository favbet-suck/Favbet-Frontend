import { postAsJson } from '@namespace/helpers';
import { getGamesLiveData } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  postAsJson: jest.fn()
}));

describe('getGamesLiveData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call post with the correct endpoint with given parameters and return transformed data', async () => {
    const mockRequestPayload = {
      providerIds: ['123', '456'],
      internalGameIds: ['789'],
      currency: 'USD'
    };

    const mockApiResponse = {
      status: 'success',
      items: [
        {
          id: 1,
          provider_id: '123',
          internal_game_id: '789',
          currency: 'USD',
          language: 'en',
          min_bet: '0.10',
          max_bet: '100.00',
          table_open: true,
          seats_total: 6,
          seats_available: 4,
          seats_taken: 2,
          updated_at: '2024-12-12T00:00:00Z',
          results: [1, 2, 3]
        }
      ]
    };

    (postAsJson as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await getGamesLiveData(mockRequestPayload);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/casino-live-data/v1/live-games/get-online-stats',
      {
        provider_ids: ['123', '456'],
        internal_game_ids: ['789'],
        currency: 'USD'
      }
    );

    expect(result).toEqual({
      status: 'success',
      items: [
        {
          id: 1,
          providerId: '123',
          internalGameId: '789',
          currency: 'USD',
          language: 'en',
          minBet: '0.10',
          maxBet: '100.00',
          tableOpen: true,
          seatsTotal: 6,
          seatsAvailable: 4,
          seatsTaken: 2,
          updatedAt: '2024-12-12T00:00:00Z',
          results: [1, 2, 3]
        }
      ]
    });
  });

  it('should handle empty arrays gracefully', async () => {
    const mockRequestPayload = {
      providerIds: [],
      internalGameIds: [],
      currency: 'EUR'
    };

    const mockApiResponse = {
      status: 'success',
      items: []
    };

    (postAsJson as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await getGamesLiveData(mockRequestPayload);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/casino-live-data/v1/live-games/get-online-stats',
      {
        provider_ids: [],
        internal_game_ids: [],
        currency: 'EUR'
      }
    );

    expect(result).toEqual({
      status: 'success',
      items: []
    });
  });
});
