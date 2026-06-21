import { matchPath } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useHistory, useSearchParams } from '@namespace/router';
import { useGetPromotionGoBack } from './index';

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn().mockReturnValue('/previous-path'),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'PREV_PATHNAME'
  }
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(),
  useHistory: jest.fn().mockReturnValue({
    goBack: jest.fn(),
    push: jest.fn()
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    promotions: '/promotions',
    login: '/login'
  }))
}));

jest.mock('react-router', () => ({
  matchPath: jest.fn()
}));

describe('useGetPromotionGoBack', () => {
  it('should push to backTo', () => {
    const push = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue({
      backTo: '/promotions/back'
    });
    (useHistory as jest.Mock).mockReturnValue({
      push
    });

    const { result } = renderHook(() => useGetPromotionGoBack('promotions'));

    result.current();

    expect(push).toHaveBeenCalledWith('/promotions/back');
  });

  it('should go back if "prevPathname" is defined and not from the login page', () => {
    const push = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useHistory as jest.Mock).mockReturnValue({
      push
    });
    (matchPath as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useGetPromotionGoBack('promoType'));

    result.current();

    expect(push).toHaveBeenCalled();
  });

  it('should push to promotionsCategory', () => {
    const push = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useHistory as jest.Mock).mockReturnValue({
      push
    });
    (matchPath as jest.Mock).mockReturnValue({ path: '/login' });

    const { result } = renderHook(() => useGetPromotionGoBack('promotions'));

    result.current();

    expect(push).toHaveBeenCalledWith('/promotions/promotions');
  });
});
