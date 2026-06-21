import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { PROMO_TYPES } from '../../constants';

type PromoType = (typeof PROMO_TYPES)[keyof typeof PROMO_TYPES];

export const useGetActivePromoType = (): PromoType | string => {
  const { promotions, promotion, tournament, bonus } = useGeneralRoutes();

  const isPromotionPage = !isEmpty(
    useMatchPath([
      `${promotions}/promotions/:categoryId`,
      `${promotion}/:promoId`
    ])
  );

  const isTournamentsPage = !isEmpty(
    useMatchPath([
      `${promotions}/tournaments/:categoryId`,
      `${tournament}/:promoId`
    ])
  );

  const isBonusesPage = !isEmpty(
    useMatchPath([`${promotions}/bonuses/:categoryId`, `${bonus}/:promoId`])
  );

  if (isPromotionPage) {
    return PROMO_TYPES.promotion;
  }
  if (isTournamentsPage) {
    return PROMO_TYPES.tournament;
  }
  if (isBonusesPage) {
    return PROMO_TYPES.bonus;
  }

  return '';
};
