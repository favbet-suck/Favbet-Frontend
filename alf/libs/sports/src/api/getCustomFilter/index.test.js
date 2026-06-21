import { camelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';
import { getCustomFilter } from './index';

jest.mock('@namespace/helpers', () => ({
  bettorrentPost: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

describe('getCustomFilter', () => {
  it('should return custom filter data', async () => {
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

    bettorrentPost.mockResolvedValue({ response: mockResponse, status: 'ok' });

    const result = await getCustomFilter();

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/pds/custom_filter/get',
      mode: 'same-origin',
      body: {}
    });

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    expect(result).toEqual(expectedCamelizedResponse);
  });

  it('should reject when request is fail', async () => {
    bettorrentPost.mockResolvedValue({ status: 'error' });

    await expect(getCustomFilter()).rejects.toEqual('error');

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/pds/custom_filter/get',
      mode: 'same-origin',
      body: {}
    });
  });
});
