import { getResourceFromCms } from '@namespace/helpers';
import { getGamesFeed, IGetGamesFeedResponse } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getResourceFromCms: jest.fn()
}));

describe('getGamesFeed', () => {
  const apiResponse = {
    feeds: [
      {
        categories: ['slots', 'table'],
        providers: ['provider1', 'provider2'],
        feedName: 'exampleFeed',
        content: {
          exampleContent: {
            games: ['game1', 'game2'],
            name: 'Example Content',
            instantGames: ['instantGame1'],
            settings: {
              logo: 'logo1.png',
              logoActive: 'logo1-active.png',
              nameTranslationKey: 'example.translation.key'
            }
          }
        }
      }
    ],
    games: { game1: { id: 'game1', name: 'Game 1' } },
    providers: { provider1: { id: 'provider1', name: 'Provider 1' } }
  } as unknown as IGetGamesFeedResponse;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call getResourceFromCms with correct URL and parameters', async () => {
    const feedNames = 'exampleFeed';
    const platform = 'desktop';
    const userSegments = ['segment1', 'segment2'];

    (getResourceFromCms as jest.Mock).mockResolvedValueOnce(apiResponse);

    await getGamesFeed({ feedNames, platform, userSegments });

    expect(getResourceFromCms).toHaveBeenCalledWith(
      '/adm-gw01/public/gamesFeedsBatch?feedNames[]=exampleFeed&platform=desktop&userSegments[]=segment1&userSegments[]=segment2'
    );
  });

  it('should handle default userSegments correctly', async () => {
    const feedNames = 'exampleFeed';
    const platform = 'mobile';

    (getResourceFromCms as jest.Mock).mockResolvedValueOnce(apiResponse);

    await getGamesFeed({ feedNames, platform });

    expect(getResourceFromCms).toHaveBeenCalledWith(
      '/adm-gw01/public/gamesFeedsBatch?feedNames[]=exampleFeed&platform=mobile&'
    );
  });

  it('should return the correct response from getResourceFromCms', async () => {
    const feedNames = 'exampleFeed';
    const platform = 'desktop';

    (getResourceFromCms as jest.Mock).mockResolvedValueOnce(apiResponse);

    const result = await getGamesFeed({ feedNames, platform });

    expect(result).toEqual(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const feedNames = 'exampleFeed';
    const platform = 'desktop';
    const error = new Error('Network Error');

    (getResourceFromCms as jest.Mock).mockRejectedValueOnce(error);

    await expect(getGamesFeed({ feedNames, platform })).rejects.toThrow(
      'Network Error'
    );
  });
});
