import type { GeneralRoutes } from '@namespace/cms/src/storeSettings';
import { PROMO_PAGE_TYPES } from '../../constants';
import { PromoId } from '../../types/promotions';

type PromoPageType =
  | (typeof PROMO_PAGE_TYPES)[keyof typeof PROMO_PAGE_TYPES]
  | null;

interface PromoPageInfo {
  promoPageType: PromoPageType;
  promoId: PromoId;
  promoPath: string | null;
}
export const getPromoPageTypePromoIdTournamentId = ({
  generalRoutes,
  path
}: {
  generalRoutes: GeneralRoutes;
  path: string;
}): PromoPageInfo => {
  const { promotions, promotion, tournament } = generalRoutes;
  const promotionPath = `${promotion}/`;
  const tournamentPath = `${tournament}/`;
  let promoPageType = null;
  let promoId = null;
  let promoPath = null;

  if (path.includes(tournamentPath)) {
    promoPageType = PROMO_PAGE_TYPES.TOURNAMENT;
    [promoId] = path.replace(tournamentPath, '').split('/');
    promoPath = tournamentPath;
  } else if (path.includes(promotionPath)) {
    promoPageType = PROMO_PAGE_TYPES.PROMOTION;
    [promoId] = path.replace(promotionPath, '').split('/');
    promoPath = promotionPath;
  } else if (path.includes(promotions)) {
    promoPageType = PROMO_PAGE_TYPES.PROMOTIONS;
  }

  return { promoPageType, promoId, promoPath };
};
