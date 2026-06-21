import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { PROMO_TYPES } from '../../constants';
import { useGetActivePromoType } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    promotions: '/promotions',
    promotion: '/promotion',
    tournament: '/tournament',
    bonus: '/bonus'
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useHistory: jest.fn().mockReturnValue({
    replace: jest.fn()
  }),
  useLocation: jest.fn(() => ({
    pathname: '/'
  }))
}));

describe('useGetActivePromoType', () => {
  it('should return default value', () => {
    const { result } = renderHook(() => useGetActivePromoType());

    expect(result.current).toBe('');
  });

  it('should return page type Promotions', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/promotions/promotions/:categoryId'
    });
    const { result } = renderHook(() => useGetActivePromoType());

    expect(result.current).toBe(PROMO_TYPES.promotion);
  });

  it('should return page type Tournaments', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/promotions/tournaments/:categoryId'
    });
    const { result } = renderHook(() => useGetActivePromoType());

    expect(result.current).toBe(PROMO_TYPES.tournament);
  });

  it('should return page type Bonus', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/promotions/bonuses/:categoryId'
    });
    const { result } = renderHook(() => useGetActivePromoType());

    expect(result.current).toBe(PROMO_TYPES.bonus);
  });
});
