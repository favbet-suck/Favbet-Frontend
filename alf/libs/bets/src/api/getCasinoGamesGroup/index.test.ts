import { camelizeKeys } from 'humps';
import { DateTime } from 'luxon';
import { getDateOptionIdDates } from '@namespace/common';
import { post } from '@namespace/helpers';
import { getCasinoGameIds } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn(),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  }
}));

jest.mock('@namespace/common', () => ({
  FILTER_ALL_VALUE: 'all',
  getDateOptionIdDates: jest.fn(() => ({}))
}));

jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: jest.requireActual('@namespace/i18n').DATE_FORMATS_TYPES
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

describe('getCasinoGameIds', () => {
  const getDateOptionIdDatesMock = getDateOptionIdDates as jest.Mock;
  const postMock = post as jest.Mock;
  const camelizeKeysMock = camelizeKeys as jest.Mock;
  const mockData = {
    items: [
      { internalGameIds: ['game-1', 'game-2'] },
      { internalGameIds: ['game-3'] }
    ]
  };

  beforeEach(() => {
    getDateOptionIdDates.mockReturnValue({});
  });

  it('should call "post" with correct params', async () => {
    getDateOptionIdDatesMock.mockReturnValue({
      startDate: DateTime.fromISO('2025-06-23'),
      endDate: DateTime.fromISO('2025-06-25')
    });

    postMock.mockResolvedValue({ data: mockData });
    camelizeKeysMock.mockReturnValue(mockData);

    const params = {
      dateOptionId: '2',
      categoryId: 'category-123'
    };

    const expectedParams = {
      created_from: '2025-06-23 00:00:00',
      created_to: '2025-06-25 00:00:00',
      category_id: 'category-123'
    };

    await getCasinoGameIds(params);

    expect(postMock).toHaveBeenCalledWith(
      '/service/transaction-history/transaction-history/v3/reports/get-played-games',
      expectedParams
    );
  });

  it('should return an array of game IDs', async () => {
    postMock.mockResolvedValue({ data: mockData });
    camelizeKeysMock.mockReturnValue(mockData);

    const result = await getCasinoGameIds({
      dateOptionId: '2',
      categoryId: 'category-123'
    });

    const expectedResult = ['game-1', 'game-2', 'game-3'];

    expect(result).toStrictEqual(expectedResult);
  });

  it('should handle missing optional parameters correctly', async () => {
    postMock.mockResolvedValue({ data: mockData });
    camelizeKeysMock.mockReturnValue(mockData);

    const result = await getCasinoGameIds({
      categoryId: 'popular'
    });

    const expectedParams = {
      category_id: 'popular'
    };

    expect(postMock).toHaveBeenCalledWith(
      '/service/transaction-history/transaction-history/v3/reports/get-played-games',
      expectedParams
    );

    const expectedResult = ['game-1', 'game-2', 'game-3'];
    expect(result).toStrictEqual(expectedResult);
  });
});
