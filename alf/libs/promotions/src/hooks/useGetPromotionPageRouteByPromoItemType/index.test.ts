import { useGetPromotionPageRouteByPromoItemType } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    promotion: '/promotion',
    tournament: '/tournament'
  }))
}));

describe('useGetPromotionPageRouteByPromoItemType', () => {
  it('should return promoPageRoute', () => {
    const route = useGetPromotionPageRouteByPromoItemType({
      activePromoItemType: 'promotion'
    });

    expect(route).toBe('/promotion');
  });

  it('should return tournamentPageRoute', () => {
    const route = useGetPromotionPageRouteByPromoItemType({
      activePromoItemType: 'tournament'
    });

    expect(route).toBe('/tournament');
  });
});
