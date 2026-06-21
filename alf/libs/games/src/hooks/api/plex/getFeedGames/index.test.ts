import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import { IGamePlexCategory } from '../../../../types';
import { ISingleProviderResponseBase } from '../../../../types/api';
import { getFeedGames } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  formatAsUriParameters: jest.fn(),
  pathToUrl: jest.fn(),
  PLEX_API_PATH: 'plex'
}));

describe('getFeedGames', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint without feedName and default filter', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = '';
    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    const mockResponse: IGamePlexCategory[] = [
      {
        providerId: 'providerId',
        providerName: 'providerName'
      } as IGamePlexCategory
    ];

    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedGames({ platform, lang, feedName });

    expect(formatAsUriParameters).toHaveBeenCalledWith({});
    expect(get).toHaveBeenCalledWith(`${expectedUrl}/games?`);
    expect(result).toEqual(mockResponse);
  });

  it('should call get with the correct endpoint with a feedName and filter', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = 'popular-games';
    const filter = { limit: 10, offset: 5 };
    (formatAsUriParameters as jest.Mock).mockReturnValue('limit=10&offset=5');
    const mockResponse = {
      games: [
        {
          providerId: 'providerId',
          providerName: 'providerName'
        }
      ] as IGamePlexCategory[],
      providers: [
        {
          id: '1',
          serviceId: 1
        }
      ] as ISingleProviderResponseBase[]
    };

    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedGames({ platform, lang, feedName, filter });

    expect(formatAsUriParameters).toHaveBeenCalledWith(filter);
    expect(get).toHaveBeenCalledWith(
      `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/games?limit=10&offset=5`
    );
    expect(result).toEqual(mockResponse);
  });

  it('should handle an empty response', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = 'top-rated';
    const expectedUrl = `/service/${PLEX_API_PATH}/v2/${platform}/${lang}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    const mockResponse: IGamePlexCategory[] = [];

    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedGames({ platform, lang, feedName });

    expect(result).toEqual([]);
  });
});
