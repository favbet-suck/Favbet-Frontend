import { useGeneralRoutes } from '@namespace/cms';
import { PROMO_TYPES } from '../../constants';

type PromotionPageRouteByPromoTypeProps = {
  activePromoType: (typeof PROMO_TYPES)[keyof typeof PROMO_TYPES];
};

export const useGetPromotionPageRouteByPromoType = ({
  activePromoType
}: PromotionPageRouteByPromoTypeProps): string => {
  const { promotion: promoPageRoute, tournament: tournamentPageRoute } =
    useGeneralRoutes();

  const promoTypeToPageRoute = {
    [PROMO_TYPES.promotion]: promoPageRoute,
    [PROMO_TYPES.tournament]: tournamentPageRoute,
    [PROMO_TYPES.widget]: undefined,
    [PROMO_TYPES.bonus]: undefined
  };

  return promoTypeToPageRoute[activePromoType] ?? '';
};
