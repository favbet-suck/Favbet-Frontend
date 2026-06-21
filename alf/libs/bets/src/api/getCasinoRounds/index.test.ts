import { getDateOptionIdDates } from '@namespace/common';
import { post } from '@namespace/helpers';
import { getCasinoRounds } from './index';

jest.mock('@namespace/i18n', () => jest.requireActual('@namespace/i18n'));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn().mockResolvedValue({
    data: {
      items: [],
      meta: { page_count: 1, page_number: 1, page_size: 10, total_count: 0 }
    }
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {
    COEF_TYPE: 'COEF_TYPE'
  },
  getLocalStorageValue: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  getDateOptionIdDates: jest.fn(
    jest.requireActual('@namespace/common').getDateOptionIdDates
  ),
  FILTER_ALL_VALUE: 'all'
}));

describe('libs/bets/api/getCasinoRounds', () => {
  const postMock = jest.mocked(post);
  const getDateOptionIdDatesMock = jest.mocked(getDateOptionIdDates);
  const TEST_DATE = '2025-06-24T01:30:45.123Z';

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(TEST_DATE));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('should call "post" with correct parameters', () => {
    const dateOptionId = '2';
    const gameId = '123';
    const serviceId = '456';
    const categoryId = '789';
    const page = 2;
    const limit = 20;
    const data = {
      dateOptionId,
      gameId,
      serviceId,
      categoryId,
      page,
      limit
    };

    getCasinoRounds(data);

    const expectedEndpoint =
      '/service/transaction-history/transaction-history/v3/reports/get-games-by-date';
    const expectedParams = {
      internal_game_id: gameId,
      provider_id: serviceId,
      created_to: '2025-06-25 00:00:00',
      page_size: limit,
      page_number: page,
      created_from: '2025-06-23 00:00:00',
      category_id: categoryId
    };

    expect(postMock).toHaveBeenCalledWith(expectedEndpoint, expectedParams);
  });

  it('should call getDateOptionIdDates with dateOptionId', () => {
    getCasinoRounds({ dateOptionId: '2' });

    expect(getDateOptionIdDatesMock).toHaveBeenCalledWith('2', {
      startDateProp: undefined,
      endDateProp: undefined
    });
  });

  it('should return with valid params', async () => {
    const mockApiResponse = {
      data: {
        items: [
          {
            provider_id: 1,
            internal_game_id: 10,
            date: '2026-01-27',
            has_more: false,
            bets: []
          }
        ],
        meta: {
          page_count: 1,
          page_number: 1,
          page_size: 10,
          total_count: 1
        }
      }
    };

    postMock.mockResolvedValue(mockApiResponse);

    const result = await getCasinoRounds({ dateOptionId: '2' });
    const expectedParams = {
      items: [
        {
          providerId: 1,
          internalGameId: 10,
          date: '2026-01-27',
          hasMore: false,
          bets: []
        }
      ],
      meta: {
        pageCount: 1,
        pageNumber: 1,
        pageSize: 10,
        totalCount: 1
      }
    };

    expect(result).toStrictEqual(expectedParams);
  });
});
