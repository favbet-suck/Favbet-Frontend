import { PROMO_PAGE_TYPES } from '../../constants';
import { siteSettingsMockResponse } from '../../mocks';
import { getPromoPageTypePromoIdTournamentId } from './index';

describe('getPromoPageTypePromoIdTournamentId', () => {
  const { generalRoutes } = siteSettingsMockResponse;

  it('should return null for promoPageType when path does not match any route', () => {
    const result = getPromoPageTypePromoIdTournamentId({
      generalRoutes,
      path: '/casino'
    });
    expect(result).toEqual({
      promoPageType: null,
      promoId: null,
      promoPath: null
    });
  });

  it('should return TOURNAMENT type with correct promoId and promoPath', () => {
    const result = getPromoPageTypePromoIdTournamentId({
      generalRoutes,
      path: '/promotions/tournament/12345'
    });
    expect(result).toEqual({
      promoPageType: PROMO_PAGE_TYPES.TOURNAMENT,
      promoId: '12345',
      promoPath: '/promotions/tournament/'
    });
  });

  it('should return PROMOTION type with correct promoId and promoPath', () => {
    const result = getPromoPageTypePromoIdTournamentId({
      generalRoutes,
      path: '/promotions/promotion/67890'
    });
    expect(result).toEqual({
      promoPageType: PROMO_PAGE_TYPES.PROMOTION,
      promoId: '67890',
      promoPath: '/promotions/promotion/'
    });
  });

  it('should return PROMOTIONS type when path matches promotions route', () => {
    const result = getPromoPageTypePromoIdTournamentId({
      generalRoutes,
      path: '/promotions'
    });
    expect(result).toEqual({
      promoPageType: PROMO_PAGE_TYPES.PROMOTIONS,
      promoId: null,
      promoPath: null
    });
  });
});
