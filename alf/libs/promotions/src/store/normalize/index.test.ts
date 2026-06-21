import {
  BONUSES_SECTION_ACTIVE,
  BONUSES_SECTION_AVAILABLE,
  PROMO_TYPES
} from '../../constants';
import {
  mockBonuses,
  mockListOfSelectedPromo,
  mockNormalizedPromoConfig,
  mockPromoConfigWithAvailableActive,
  mockPromotions,
  mockRecentlyCompletedPromoConfig,
  mockTournaments
} from '../../mocks';
import checkIsActivePromo from '../../utils/checkIsActivePromo';
import {
  normalizePromoTabs,
  parsePromoBonusesApi,
  parsePromotionsApi,
  parseRecentlyPromoConfig,
  parseTournaments
} from './index';
import { PromoConfig } from './types';

jest.mock('../../utils/checkIsActivePromo', () => ({
  __esModule: true,
  default: jest.fn()
}));

const mockFilteredSegments = jest.fn();

describe('normalizePromoTabs', () => {
  it('should fallback to defaultTabsOrder and normalize list with keyBy(itemId)', () => {
    const result = normalizePromoTabs(mockNormalizedPromoConfig);

    expect(result).toHaveProperty(PROMO_TYPES.promotion);
    expect(result[PROMO_TYPES.promotion].enabled).toBe(true);

    expect(result[PROMO_TYPES.promotion].categories.Featured.list).toEqual({
      'promo-1': { itemId: 'promo-1', userSegments: [] },
      'promo-2': { itemId: 'promo-2', userSegments: [] }
    });
  });

  it('should return defaultTabs with empty categories and enabled: false when config is empty', () => {
    const result = normalizePromoTabs({});

    expect(result).toEqual({
      [PROMO_TYPES.promotion]: { enabled: false, categories: {} },
      [PROMO_TYPES.bonus]: { enabled: false, categories: {} },
      [PROMO_TYPES.tournament]: { enabled: false, categories: {} },
      [PROMO_TYPES.widget]: { enabled: false, categories: {} }
    });
  });

  it('should respect custom tabsPosition order if provided', () => {
    const customOrder = [
      PROMO_TYPES.widget,
      PROMO_TYPES.tournament,
      PROMO_TYPES.promotion,
      PROMO_TYPES.bonus
    ];

    const configWithCustomOrder = {
      ...mockNormalizedPromoConfig,
      tabsPosition: customOrder
    };

    const result = normalizePromoTabs(configWithCustomOrder);

    expect(Object.keys(result)).toEqual(customOrder);
  });

  it('should normalize tabs with showAvailableActiveCategories and generate AVAILABLE and ACTIVE categories', () => {
    const config = JSON.parse(
      JSON.stringify(mockPromoConfigWithAvailableActive)
    );

    for (const tab of Object.values(PROMO_TYPES)) {
      const tabData = config[tab];
      if (tabData?.list && !Array.isArray(tabData.list)) {
        tabData.list = Object.values(tabData.list);
      }
    }

    const result = normalizePromoTabs(config as PromoConfig);

    expect(
      result[PROMO_TYPES.promotion].categories[BONUSES_SECTION_AVAILABLE].list
    ).toEqual({
      'promo-1': { itemId: 'promo-1', userSegments: [] },
      'promo-2': { itemId: 'promo-2', userSegments: [] }
    });

    expect(result[PROMO_TYPES.promotion].categories).toHaveProperty(
      BONUSES_SECTION_ACTIVE
    );

    expect(
      result[PROMO_TYPES.promotion].categories[BONUSES_SECTION_ACTIVE].list
    ).toEqual({});
  });

  it('should skip unknown tab keys in tabsPosition', () => {
    const configWithInvalidTab = {
      ...mockNormalizedPromoConfig,
      tabsPosition: ['unknow', PROMO_TYPES.promotion]
    };

    const result = normalizePromoTabs(configWithInvalidTab);

    expect(Object.keys(result)).toEqual([PROMO_TYPES.promotion]);
  });

  it('should handle missing categories gracefully', () => {
    const config = {
      ...mockNormalizedPromoConfig,
      [PROMO_TYPES.promotion]: {
        ...mockNormalizedPromoConfig[PROMO_TYPES.promotion],
        categories: undefined
      }
    } as PromoConfig;

    const result = normalizePromoTabs(config);

    expect(result[PROMO_TYPES.promotion].categories).toEqual({});
  });
});

describe('parseRecentlyPromoConfig', () => {
  it('should normalize list into keyBy(itemId)', () => {
    const result = parseRecentlyPromoConfig(mockRecentlyCompletedPromoConfig);

    expect(result).toStrictEqual(mockRecentlyCompletedPromoConfig);
  });

  it('should return empty object if config is empty', () => {
    expect(parseRecentlyPromoConfig({})).toStrictEqual({});
  });
});

describe('parsePromotionsApi', () => {
  it('should return only correct and valid promotions', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromotionsApi(
      mockPromotions,
      PROMO_TYPES.promotion,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('promo1');

    expect(checkIsActivePromo).toHaveBeenCalledTimes(7);
    expect(mockFilteredSegments).toHaveBeenCalledTimes(7);
  });

  it('should exclude promotion if enabled is false', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('guest')
    );

    const result = parsePromotionsApi(
      mockPromotions,
      PROMO_TYPES.promotion,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'promo2')).toBeUndefined();
  });

  it('should exclude promotion if type does not match activePromoType', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('guest')
    );

    const result = parsePromotionsApi(
      mockPromotions,
      PROMO_TYPES.promotion,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'promo3')).toBeUndefined();
  });

  it('should exclude promotion if user segments do not match', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromotionsApi(
      mockPromotions,
      PROMO_TYPES.promotion,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'promo4')).toBeUndefined();
  });

  it('should exclude promotion if it is not active by date', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValueOnce(false);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromotionsApi(
      mockPromotions,
      PROMO_TYPES.promotion,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'promo1')).toBeUndefined();
  });
});

describe('parseTournaments', () => {
  it('should return empty object if tournaments is empty', () => {
    expect(parseTournaments([])).toStrictEqual({});
  });

  it('should normalize tournaments array into object by id', () => {
    expect(parseTournaments(mockTournaments)).toStrictEqual({
      '123': mockTournaments[0],
      '456': mockTournaments[1]
    });
  });
});

describe('parsePromoBonusesApi', () => {
  it('should return only correct and valid bonuses', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromoBonusesApi(
      mockBonuses,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result).toHaveLength(1);
    expect(result[0].promoId).toBe('bonus1');

    expect(checkIsActivePromo).toHaveBeenCalledTimes(3);
    expect(mockFilteredSegments).toHaveBeenCalledTimes(3);
  });

  it('should exclude bonus if enabled is false', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('guest')
    );

    const result = parsePromoBonusesApi(
      mockBonuses,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'bonus2')).toBeUndefined();
  });

  it('should exclude bonus if it is not active by date', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(false);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromoBonusesApi(
      mockBonuses,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'bonus1')).toBeUndefined();
  });

  it('should exclude bonus if user segments do not match', () => {
    (checkIsActivePromo as jest.Mock).mockReturnValue(true);
    mockFilteredSegments.mockImplementation((segments) =>
      segments.includes('user')
    );

    const result = parsePromoBonusesApi(
      mockBonuses,
      mockFilteredSegments,
      mockListOfSelectedPromo
    );

    expect(result.find((r) => r.promoId === 'bonus3')).toBeUndefined();
  });
});
