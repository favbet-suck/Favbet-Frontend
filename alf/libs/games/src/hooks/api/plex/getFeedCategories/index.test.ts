import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import { IGetFeedCategoryResponse } from '../../../../types';
import { getFeedCategories } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  formatAsUriParameters: jest.fn(),
  pathToUrl: jest.fn(),
  PLEX_API_PATH: 'plex'
}));

describe('getFeedCategories', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint with default filter', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = 'popular-games';
    const mockResponse: IGetFeedCategoryResponse[] = [
      {
        id: 'slots',
        name: 'slots',
        logo: 'url',
        logoActive: 'url',
        games: [],
        instantGames: [],
        total: 100
      }
    ];

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');

    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategories({ platform, lang, feedName });

    expect(formatAsUriParameters).toHaveBeenCalledWith({});
    expect(get).toHaveBeenCalledWith(`${expectedUrl}?`);
    expect(result).toEqual(mockResponse);
  });

  it('should call get with the correct endpoint with provided filter', async () => {
    const platform = 'mobile';
    const lang = 'de';
    const feedName = 'new-releases';
    const filter = { limit: 10, offset: 5 };
    const mockResponse: IGetFeedCategoryResponse[] = [
      {
        id: 'slots',
        name: 'slots',
        logo: 'url',
        logoActive: 'url',
        games: [],
        instantGames: [],
        total: 100
      }
    ];

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('limit=10&offset=5');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategories({
      platform,
      lang,
      feedName,
      filter
    });

    expect(formatAsUriParameters).toHaveBeenCalledWith(filter);
    expect(get).toHaveBeenCalledWith(`${expectedUrl}?limit=10&offset=5`);
    expect(result).toEqual(mockResponse);
  });

  it('should handle empty array response', async () => {
    const platform = 'desktop';
    const lang = 'fr';
    const feedName = 'top-rated';
    const mockResponse: IGetFeedCategoryResponse[] = [];

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategories({ platform, lang, feedName });

    expect(result).toEqual([]);
  });
});
