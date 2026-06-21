import { camelizeKeys, decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';
import { getCustomFilterTournaments } from './index';

jest.mock('@namespace/helpers', () => ({
  bettorrentPost: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn(),
  decamelizeKeys: jest.fn()
}));

describe('getCustomFilterTournaments', () => {
  const mockResponse = [
    {
      categoryId: 3384,
      sportId: 1,
      tournamentId: 1229890
    },
    {
      categoryId: 37788,
      sportId: 185,
      tournamentId: 3318912
    },
    {
      categoryId: 1498,
      sportId: 2,
      tournamentId: 3315320
    },
    {
      categoryId: 36822,
      sportId: 184,
      tournamentId: 3318964
    }
  ];
  const mockParams = {
    sportId: 1,
    lang: 'en',
    serviceId: 0,
    partnerId: 58
  };

  beforeEach(() => {
    bettorrentPost.mockReset();
  });

  it('should fetch custom filter tournaments and return camelized response', async () => {
    bettorrentPost.mockResolvedValue({ response: mockResponse });

    const result = await getCustomFilterTournaments(mockParams);

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/tournament/get',
      mode: 'same-origin',
      body: decamelizeKeys(mockParams)
    });

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    expect(result).toEqual(expectedCamelizedResponse);
  });

  it('should handle error response', async () => {
    bettorrentPost.mockRejectedValue('error');

    await expect(getCustomFilterTournaments(mockParams)).rejects.toEqual(
      'error'
    );

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/tournament/get',
      mode: 'same-origin',
      body: decamelizeKeys(mockParams)
    });
  });

  it('should return empty response', async () => {
    bettorrentPost.mockResolvedValue({});

    const result = await getCustomFilterTournaments({});

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/tournament/get',
      mode: 'same-origin',
      body: undefined
    });

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    expect(result).toEqual(expectedCamelizedResponse);
  });
});
