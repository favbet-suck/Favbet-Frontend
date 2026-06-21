import { get } from '@namespace/helpers';
import { getInnerGamesIds } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn()
}));

describe('getInnerGamesIds', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint with default limit and return camelized data', async () => {
    const mockServiceId = 42;
    const defaultLimit = 300;

    const mockApiResponse = {
      data: {
        games: [
          {
            enabled: true,
            extra_data: { some_key: 'value' },
            game_id: 123,
            game_list: [1, 2, 3],
            game_name: 'Game Name',
            has_freespin: false,
            platform: {
              desktop: {
                provider_game_id: 'desktop-provider-game-id',
                enabled: true,
                has_demo: false,
                extra_data: {}
              },
              mobile: {
                provider_game_id: 'mobile-provider-game-id',
                enabled: true,
                has_demo: true,
                extra_data: {}
              },
              android: {
                provider_game_id: 'android-provider-game-id',
                enabled: false,
                has_demo: false,
                extra_data: { key: 'val' }
              },
              ios: {
                provider_game_id: 'ios-provider-game-id',
                enabled: true,
                has_demo: false,
                extra_data: {}
              }
            },
            providerId: 10
          }
        ]
      }
    };

    (get as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await getInnerGamesIds({ serviceId: mockServiceId });

    expect(get).toHaveBeenCalledWith(
      `/service/GM/api/providers/${mockServiceId}/games?limit=${defaultLimit}`
    );
    expect(result).toEqual({
      data: {
        games: [
          {
            enabled: true,
            extraData: { someKey: 'value' },
            gameId: 123,
            gameList: [1, 2, 3],
            gameName: 'Game Name',
            hasFreespin: false,
            platform: {
              desktop: {
                providerGameId: 'desktop-provider-game-id',
                enabled: true,
                hasDemo: false,
                extraData: {}
              },
              mobile: {
                providerGameId: 'mobile-provider-game-id',
                enabled: true,
                hasDemo: true,
                extraData: {}
              },
              android: {
                providerGameId: 'android-provider-game-id',
                enabled: false,
                hasDemo: false,
                extraData: { key: 'val' }
              },
              ios: {
                providerGameId: 'ios-provider-game-id',
                enabled: true,
                hasDemo: false,
                extraData: {}
              }
            },
            providerId: 10
          }
        ]
      }
    });
  });

  it('should use the provided limit if given', async () => {
    const mockServiceId = 42;
    const customLimit = 100;

    const mockApiResponse = {
      data: {
        games: []
      }
    };

    (get as jest.Mock).mockResolvedValueOnce(mockApiResponse);

    const result = await getInnerGamesIds({
      serviceId: mockServiceId,
      limit: customLimit
    });

    expect(get).toHaveBeenCalledWith(
      `/service/GM/api/providers/${mockServiceId}/games?limit=${customLimit}`
    );
    expect(result).toEqual({
      data: {
        games: []
      }
    });
  });
});
