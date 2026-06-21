import { createSelector } from 'reselect';
import { usePromotionsSelector } from '../../store';
import { PromotionsState, PromotionType } from '../../types';

export const selectPromoById = (promoId: string) =>
  createSelector(
    (state: PromotionsState) => state.promotions,
    (promotions: PromotionType[]) =>
      promotions.find((promo) => promo.promoId === promoId)
  );

export const usePromoById = (promoId: string) =>
  usePromotionsSelector(selectPromoById, [promoId]);
