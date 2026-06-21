import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import { IGetFeedCategoryResponse } from '../../../../types';
import { getFeedCategory } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  formatAsUriParameters: jest.fn(),
  pathToUrl: jest.fn(),
  PLEX_API_PATH: 'plex'
}));

describe('getFeedCategory', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint with default filter', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = 'popular-games';
    const categoryId = 'slots';
    const mockResponse: IGetFeedCategoryResponse = {
      id: 'slots',
      name: 'slots',
      logo: 'url',
      logoActive: 'url',
      games: [],
      instantGames: [],
      total: 100
    };

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories/${categoryId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategory({
      platform,
      lang,
      feedName,
      categoryId
    });

    expect(formatAsUriParameters).toHaveBeenCalledWith({});
    expect(get).toHaveBeenCalledWith(
      `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories/${categoryId}?`
    );
    expect(result).toEqual(mockResponse);
  });

  it('should call get with the correct endpoint with provided filter', async () => {
    const platform = 'mobile';
    const lang = 'de';
    const feedName = 'new-releases';
    const categoryId = 'table_games';
    const filter = { limit: 10, offset: 5 };
    const mockResponse: IGetFeedCategoryResponse = {
      id: 'slots',
      name: 'slots',
      logo: 'url',
      logoActive: 'url',
      games: [],
      instantGames: [],
      total: 100
    };

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories/${categoryId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('limit=10&offset=5');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategory({
      platform,
      lang,
      feedName,
      categoryId,
      filter
    });

    expect(formatAsUriParameters).toHaveBeenCalledWith(filter);
    expect(get).toHaveBeenCalledWith(
      `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories/${categoryId}?limit=10&offset=5`
    );
    expect(result).toEqual(mockResponse);
  });

  it('should handle an empty response gracefully', async () => {
    const platform = 'desktop';
    const lang = 'fr';
    const feedName = 'top-rated';
    const categoryId = 'live_casino';
    const mockResponse: IGetFeedCategoryResponse = {
      id: 'slots',
      name: 'slots',
      logo: 'url',
      logoActive: 'url',
      games: [],
      instantGames: [],
      total: 100
    };

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/categories/${categoryId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedCategory({
      platform,
      lang,
      feedName,
      categoryId
    });

    expect(result).toEqual(mockResponse);
  });
});
