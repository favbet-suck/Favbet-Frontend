import { isEmpty, keyBy } from 'lodash-es';
import {
  BONUSES_SECTION_ACTIVE,
  BONUSES_SECTION_AVAILABLE,
  PROMO_TYPES
} from '../../constants';
import checkIsActivePromo from '../../utils/checkIsActivePromo';
import { ParsedConfig, PromotionType } from '../types';
import {
  ParsedTournaments,
  PromoCategories,
  PromoCategory,
  PromoConfig,
  PromoItem,
  PromoTabsConfig,
  RecentlyCompletedPromoConfig,
  Tournament
} from './types';

const defaultTabsOrder = [
  PROMO_TYPES.promotion,
  PROMO_TYPES.bonus,
  PROMO_TYPES.tournament,
  PROMO_TYPES.widget
];
const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const normalizePromoTabs = (config: PromoConfig = {}): ParsedConfig => {
  const normalizedTabs: ParsedConfig = {};
  const normalizedConfig = normalizePromotionsConfig(config);

  const tabsPosition = normalizedConfig.tabsPosition?.map((value) =>
    value.toLowerCase()
  );
  const currentTabsOrder = tabsPosition?.length
    ? tabsPosition
    : defaultTabsOrder;

  for (const tab of currentTabsOrder) {
    const tabData = normalizedConfig[tab as keyof PromoTabsConfig];

    if (!tabData) {
      continue;
    }

    const normalizedList = tabData?.categories?.map(
      (category: PromoCategory) => ({
        ...category,
        list: keyBy(category.list, 'itemId')
      })
    );

    const normalizedCategories: PromoCategories = keyBy(
      normalizedList,
      'categoryName'
    );

    normalizedTabs[tab] = {
      ...tabData,
      enabled: tabData.enabled ?? false,
      categories: normalizedCategories
    };
  }

  return normalizedTabs;
};

const normalizePromotionsConfig = (config: PromoConfig) => {
  const normalizedTabsConfig = defaultTabsOrder.reduce((acc, tab: string) => {
    const currentTabConfig = config[tab as keyof PromoTabsConfig];
    const {
      list,
      categories,
      showAvailableActiveCategories = false
    } = currentTabConfig || {};

    return {
      ...acc,
      [tab]: {
        ...currentTabConfig,
        ...(showAvailableActiveCategories
          ? {
              categories: [
                {
                  categoryName: BONUSES_SECTION_AVAILABLE,
                  ...(list?.length && { list })
                },
                {
                  categoryName: BONUSES_SECTION_ACTIVE
                }
              ]
            }
          : { categories })
      }
    };
  }, {});

  return { ...config, ...normalizedTabsConfig };
};

export const parseRecentlyPromoConfig = (
  config: RecentlyCompletedPromoConfig
) => {
  const normalizedConfig: RecentlyCompletedPromoConfig = {};

  for (const [key, value] of Object.entries(config)) {
    normalizedConfig[key] = {
      ...value,
      list: keyBy(value.list, 'itemId')
    };
  }

  return normalizedConfig;
};

export const parsePromotionsApi = (
  promotionsApi: PromotionType[],
  activePromoType: string,
  filteredSegments: (segments: string[]) => boolean,
  listOfSelectedPromo: { [itemId: string]: PromoItem }
): PromotionType[] =>
  Object.values(promotionsApi).filter((promo) => {
    const { enabled, showFrom, showTo, type, promoId } = promo;
    const currentPromoSegments = listOfSelectedPromo[promoId]?.userSegments;
    const isActivePromo = checkIsActivePromo(showFrom, showTo, false);
    const isPromoIncludedInSegments = filteredSegments(currentPromoSegments);
    const isCorrectType =
      PROMO_TYPES[type as keyof typeof PROMO_TYPES] === activePromoType;

    return (isUsePlex || enabled) &&
      isActivePromo &&
      isCorrectType &&
      isPromoIncludedInSegments
      ? promo
      : null;
  });

export const parseTournaments = (
  tournaments: Tournament[]
): ParsedTournaments => {
  const parsedTournaments: ParsedTournaments = {};

  if (isEmpty(tournaments)) {
    return parsedTournaments;
  }

  for (const tournament of tournaments) {
    parsedTournaments[tournament.id] = tournament;
  }

  return parsedTournaments;
};

export const parsePromoBonusesApi = (
  bonuses: PromotionType[],
  filteredSegments: (segments: string[]) => boolean,
  listOfSelectedPromo: { [itemId: string]: PromoItem }
): PromotionType[] =>
  Object.values(bonuses).filter((bonus) => {
    const { enabled, showFrom, showTo, promoId } = bonus;
    const currentPromoSegments = listOfSelectedPromo[promoId]?.userSegments;
    const isActivePromo = checkIsActivePromo(showFrom, showTo, false);
    const isPromoIncludedInSegments = filteredSegments(currentPromoSegments);

    return (isUsePlex || enabled) && isActivePromo && isPromoIncludedInSegments
      ? bonus
      : null;
  });
