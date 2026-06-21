import { isEmpty, map } from 'lodash-es';
import { CacheEntry } from '../../../../types/cache';
import { PromotionsData } from '../../../../types/promotions';
import { getItemFromCache } from '../../../../utils/cache';

export const getActualPromotions = async (): Promise<string[] | null> => {
  let actualPromotions = global.ACTUAL_PROMOTIONS_IDS;

  if (!actualPromotions) {
    const data =
      await getItemFromCache<CacheEntry<PromotionsData>>('/promotions');
    if (!isEmpty(data?.data)) {
      const promotionsData = map(data?.data, 'promoId');
      global.ACTUAL_PROMOTIONS_IDS = promotionsData;
      actualPromotions = promotionsData;
    } else {
      actualPromotions = null;
    }
  }

  return actualPromotions;
};
