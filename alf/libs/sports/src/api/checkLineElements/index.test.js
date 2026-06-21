import { camelizeKeys, decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';
import { checkLineElements } from './index';

jest.mock('@namespace/helpers', () => ({
  bettorrentPost: jest.fn()
}));

jest.mock('humps', () => ({
  decamelizeKeys: jest.fn(),
  camelizeKeys: jest.fn()
}));

describe('checkLineElements', () => {
  it('should check line elements', async () => {
    const mockResponse = [
      {
        categoryId: 3384,
        sportId: 1,
        tournamentId: 1229890,
        status: 'active'
      },
      {
        categoryId: 37788,
        sportId: 185,
        tournamentId: 3318912,
        status: 'active'
      },
      {
        categoryId: 1498,
        sportId: 2,
        tournamentId: 3315320,
        status: 'active'
      },
      {
        categoryId: 36822,
        sportId: 184,
        tournamentId: 3318964,
        status: 'active'
      }
    ];
    bettorrentPost.mockResolvedValue({ response: mockResponse });

    const mockParams = {
      lineElement: [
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
      ],
      lang: 'en',
      partnerId: 58,
      serviceId: 0
    };

    const expectedCamelizedResponse = mockResponse.map(camelizeKeys);
    const result = await checkLineElements(mockParams);

    expect(bettorrentPost).toHaveBeenCalledWith({
      url: '/service/bettorrent/custom_filter/line_element/check',
      mode: 'same-origin',
      body: decamelizeKeys({
        lineElement: mockParams.lineElement.map((el) => decamelizeKeys(el)),
        lang: mockParams.lang,
        serviceId: mockParams.serviceId,
        partnerId: mockParams.partnerId
      })
    });

    expect(result).toEqual(expectedCamelizedResponse);
  });
});
