import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';
import {
  getLiveRtpGames,
  getRecentlyPlayedGames,
  getRecommendedGames,
  getWagerSlotGames,
  ISuggesterGamesData,
  ISuggesterGamesDataV3
} from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  post: jest.fn()
}));

describe('Suggester Games API Functions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getRecentlyPlayedGames', () => {
    it('should call get with the correct endpoint and return the response', async () => {
      const mockType = 'casino';
      const mockResponse: IApiResponse<ISuggesterGamesData> = {
        status: 'success',
        data: {
          internal_game_ids: ['game1', 'game2']
        }
      };

      (post as jest.Mock).mockResolvedValueOnce(mockResponse);
      const result = await getRecentlyPlayedGames(mockType);

      expect(post).toHaveBeenCalledWith(
        `/service/suggester-games/suggester/v3/recently-played-games/get-games`,
        {
          game_list: mockType
        }
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getRecommendedGames', () => {
    it('should call post with the correct endpoint with the given type', async () => {
      const mockType = 'casinoLive';
      const mockResponse: IApiResponse<ISuggesterGamesData> = {
        status: 'success',
        data: {
          internal_game_ids: ['game3', 'game4']
        }
      };

      (post as jest.Mock).mockResolvedValueOnce(mockResponse);
      const result = await getRecommendedGames(mockType);

      expect(post).toHaveBeenCalledWith(
        `/service/suggester-games/suggester/v3/recommended-games/get-games`,
        {
          game_list: mockType
        }
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getWagerSlotGames', () => {
    it('should call get with the correct endpoint and return the response', async () => {
      const mockResponse: IApiResponse<ISuggesterGamesDataV3> = {
        status: 'success',
        data: {
          items: ['slot1', 'slot2']
        }
      };

      (post as jest.Mock).mockResolvedValueOnce(mockResponse);
      const result = await getWagerSlotGames();

      expect(post).toHaveBeenCalledWith(
        `/service/suggester-games/suggester/v3/wager-slot/get-list`
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getLiveRtpGames', () => {
    it('should call get with the correct endpoint and return camelized data', async () => {
      const mockResponse = {
        status: 'success',
        data: {
          items: {
            mixed: [
              {
                internal_game_id: 1,
                return_to_player: '95.00',
                type: 'mixed'
              }
            ],
            cold: [],
            hot: []
          }
        }
      };

      (post as jest.Mock).mockResolvedValueOnce(mockResponse);
      const result = await getLiveRtpGames();

      expect(post).toHaveBeenCalledWith(
        `/service/suggester-games/suggester/v3/cold-hot/get-list`
      );
      expect(result).toEqual({
        status: 'success',
        data: {
          items: {
            mixed: [
              {
                internalGameId: 1,
                returnToPlayer: '95.00',
                type: 'mixed'
              }
            ],
            cold: [],
            hot: []
          }
        }
      });
    });
  });
});
