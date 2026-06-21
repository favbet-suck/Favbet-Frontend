import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH
} from '@namespace/helpers';
import { IGetFeedProviderResponse } from '../../../../types';
import { getFeedProvider } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  formatAsUriParameters: jest.fn(),
  pathToUrl: jest.fn(),
  PLEX_API_PATH: 'plex'
}));

describe('getFeedProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint with default filter', async () => {
    const platform = 'desktop';
    const lang = 'en';
    const feedName = 'popular-games';
    const providerId = 'provider_one';
    const mockResponse = {
      total: 2,
      id: '1',
      serviceId: 2,
      games: [
        { id: '123', name: 'Game One' },
        { id: '456', name: 'Game Two' }
      ]
    } as IGetFeedProviderResponse;

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/providers/${providerId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedProvider({
      platform,
      lang,
      feedName,
      providerId
    });

    expect(formatAsUriParameters).toHaveBeenCalledWith({});
    expect(get).toHaveBeenCalledWith(`${expectedUrl}?`);
    expect(result).toEqual(mockResponse);
  });

  it('should call get with the correct endpoint with provided filter', async () => {
    const platform = 'mobile';
    const lang = 'de';
    const feedName = 'new-releases';
    const providerId = 'provider_two';
    const filter = { limit: 10, offset: 5 };

    const mockResponse = {
      total: 1,
      id: '2',
      serviceId: 3,
      games: [{ id: '457', name: 'Game Three' }]
    } as IGetFeedProviderResponse;

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/providers/${providerId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('limit=10&offset=5');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedProvider({
      platform,
      lang,
      feedName,
      providerId,
      filter
    });

    expect(formatAsUriParameters).toHaveBeenCalledWith(filter);
    expect(get).toHaveBeenCalledWith(`${expectedUrl}?limit=10&offset=5`);
    expect(result).toEqual(mockResponse);
  });

  it('should handle an empty games list response', async () => {
    const platform = 'desktop';
    const lang = 'fr';
    const feedName = 'top-rated';
    const providerId = 'provider_three';

    const mockResponse: IGetFeedProviderResponse[] = [];

    const expectedUrl = `/service/${PLEX_API_PATH}/v1/${platform}/${lang}/gamesFeeds/${feedName}/providers/${providerId}`;
    (pathToUrl as jest.Mock).mockReturnValue(expectedUrl);
    (formatAsUriParameters as jest.Mock).mockReturnValue('');
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getFeedProvider({
      platform,
      lang,
      feedName,
      providerId
    });

    expect(result).toEqual(mockResponse);
  });
});
