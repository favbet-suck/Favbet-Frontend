import { decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';
import { setCustomFilter } from './index.js';

jest.mock('@namespace/helpers', () => ({
  bettorrentPost: jest.fn()
}));

jest.mock('humps', () => ({
  decamelizeKeys: jest.fn()
}));

describe('setCustomFilter', () => {
  const mockFilter = [
    {
      categoryId: 123,
      sportId: 1,
      tournamentId: 456,
      status: 'active'
    },
    {
      categoryId: 456,
      sportId: 2,
      tournamentId: 789,
      status: 'inactive'
    }
  ];

  beforeEach(() => {
    bettorrentPost.mockReset();
  });

  it('should send a request to set custom filter with camelized keys', async () => {
    bettorrentPost.mockResolvedValue({ response: 'success' });

    await setCustomFilter({ filter: mockFilter });

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/pds/custom_filter/set',
      mode: 'same-origin',
      body: {
        filter: mockFilter.map((item) => decamelizeKeys(item))
      }
    });
  });

  it('should handle error response', async () => {
    bettorrentPost.mockRejectedValue({ error: 'error' });

    await expect(setCustomFilter({ filter: mockFilter })).rejects.toEqual({
      error: 'error'
    });

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/pds/custom_filter/set',
      mode: 'same-origin',
      body: {
        filter: mockFilter.map((item) => decamelizeKeys(item))
      }
    });
  });

  it('should send a request with empty filter', async () => {
    bettorrentPost.mockResolvedValue({ response: 'success' });

    await expect(setCustomFilter({}));

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/pds/custom_filter/set',
      mode: 'same-origin',
      body: {
        filter: mockFilter.map((item) => decamelizeKeys(item))
      }
    });
  });
});
