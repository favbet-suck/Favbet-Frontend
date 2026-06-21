import { useGetPromotionPageRouteByPromoType } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    promotion: '/promotion',
    tournament: '/tournament'
  }))
}));

describe('useGetPromotionPageRouteByPromoType', () => {
  it('should return promoPageRoute', () => {
    const route = useGetPromotionPageRouteByPromoType({
      activePromoType: 'promotions'
    });

    expect(route).toBe('/promotion');
  });

  it('should return tournamentPageRoute', () => {
    const route = useGetPromotionPageRouteByPromoType({
      activePromoType: 'tournaments'
    });

    expect(route).toBe('/tournament');
  });
});
