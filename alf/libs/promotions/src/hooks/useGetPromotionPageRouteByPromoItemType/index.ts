import { useGeneralRoutes } from '@namespace/cms';
import { PROMOTION_ITEM_TYPES } from '../../constants';

export type PromotionPageRouteByPromoItemType = {
  activePromoItemType: (typeof PROMOTION_ITEM_TYPES)[keyof typeof PROMOTION_ITEM_TYPES];
};

export const useGetPromotionPageRouteByPromoItemType = ({
  activePromoItemType
}: PromotionPageRouteByPromoItemType): string | undefined => {
  const { promotion: promoPageRoute, tournament: tournamentPageRoute } =
    useGeneralRoutes();

  const promoItemTypeToPageRoute = {
    [PROMOTION_ITEM_TYPES.PROMOTION]: promoPageRoute,
    [PROMOTION_ITEM_TYPES.TOURNAMENT]: tournamentPageRoute,
    [PROMOTION_ITEM_TYPES.BONUS]: undefined,
    [PROMOTION_ITEM_TYPES.WIDGET]: undefined
  };

  return promoItemTypeToPageRoute[activePromoItemType];
};
