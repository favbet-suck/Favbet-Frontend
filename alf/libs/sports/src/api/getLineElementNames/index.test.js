import { camelizeKeys, decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';
import { getLineElementNames } from './index.js';

jest.mock('@namespace/helpers', () => ({
  bettorrentPost: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn(),
  decamelizeKeys: jest.fn()
}));

describe('getLineElementNames', () => {
  const mockResponse = [
    [
      {
        categoryId: 922,
        sportId: 1,
        tournamentId: 3315707,
        name: ['Soccer', 'Europe']
      }
    ]
  ];
  const mockParams = {
    lineElement: [
      {
        categoryId: 922,
        sportId: 1,
        tournamentId: 3315707
      }
    ],
    lang: 'en',
    partnerId: 58,
    serviceId: 0
  };

  beforeEach(() => {
    bettorrentPost.mockReset();
  });

  it('should fetch line element names and return camelized response', async () => {
    bettorrentPost.mockResolvedValue({ response: mockResponse });

    const result = await getLineElementNames(mockParams);

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/line_element_name/get',
      mode: 'same-origin',
      body: decamelizeKeys({
        lineElement: [
          {
            categoryId: 922,
            sportId: 1,
            tournamentId: 3315707
          }
        ],
        lang: 'en',
        serviceId: 0
      })
    });

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    expect(result).toEqual(expectedCamelizedResponse);
  });

  it('should handle error response', async () => {
    bettorrentPost.mockRejectedValue({ error: 'error' });

    await expect(getLineElementNames(mockParams)).rejects.toEqual({
      error: 'error'
    });

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/line_element_name/get',
      mode: 'same-origin',
      body: decamelizeKeys({
        lineElement: [
          {
            categoryId: 922,
            sportId: 1,
            tournamentId: 3315707
          }
        ],
        lang: 'en',
        serviceId: 0
      })
    });
  });

  it('should fetch with empty line elements', async () => {
    bettorrentPost.mockResolvedValue({});

    const result = await getLineElementNames({});

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/line_element_name/get',
      mode: 'same-origin',
      body: undefined
    });

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    expect(result).toEqual(expectedCamelizedResponse);
  });
});
