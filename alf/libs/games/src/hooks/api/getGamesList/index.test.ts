import { formatAsUriParameters, get } from '@namespace/helpers';
import { IGame } from '../../../types';
import { getGamesList } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn(),
  formatAsUriParameters: jest.fn()
}));

describe('getGamesList', () => {
  const apiResponse = [
    { id: 1, name: 'Game 1' },
    { id: 2, name: 'Game 2' }
  ] as unknown as IGame[];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct URL', async () => {
    const userSegments = ['segment1', 'segment2'];
    const platform = 'desktop';
    const gamesIds = [1, 2];
    const formattedParams =
      'games=1,2&userSegments=segment1,segment2&platform=desktop';

    (formatAsUriParameters as jest.Mock).mockReturnValueOnce(formattedParams);
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);

    await getGamesList({ userSegments, platform, gamesIds });

    expect(formatAsUriParameters).toHaveBeenCalledWith(
      { games: gamesIds, userSegments, platform },
      true
    );
    expect(get).toHaveBeenCalledWith(
      `/adm-gw01/public/games?${formattedParams}`
    );
  });

  it('should return the correct response from get', async () => {
    const userSegments = ['segment1'];
    const platform = 'desktop';
    const gamesIds = [1];

    (formatAsUriParameters as jest.Mock).mockReturnValueOnce(
      'games=1&userSegments=segment1&platform=desktop'
    );
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);

    const result = await getGamesList({ userSegments, platform, gamesIds });

    expect(result).toEqual(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const userSegments = ['segment1'];
    const platform = 'desktop';
    const gamesIds = [1];
    const error = new Error('Network Error');

    (formatAsUriParameters as jest.Mock).mockReturnValueOnce(
      'games=1&userSegments=segment1&platform=desktop'
    );
    (get as jest.Mock).mockRejectedValueOnce(error);

    await expect(
      getGamesList({ userSegments, platform, gamesIds })
    ).rejects.toThrow('Network Error');
  });
});
