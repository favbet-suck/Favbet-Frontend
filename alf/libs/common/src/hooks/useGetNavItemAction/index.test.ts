import { renderHook } from '@testing-library/react';
import { useGetNavItemAction } from './index';

const mockUseLocation = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useLocation: () => mockUseLocation()
}));

describe('useGetNavItemAction', () => {
  beforeEach(() => {
    mockUseLocation.mockReturnValue({ pathname: '/casino' });
  });

  it('returns link when not action link', () => {
    const { result } = renderHook(() =>
      useGetNavItemAction({ isActionLink: false, link: '/sports' })
    );

    expect(result.current).toEqual({ link: '/sports' });
  });

  it('builds smartico action link', () => {
    const { result } = renderHook(() =>
      useGetNavItemAction({
        isActionLink: true,
        link: 'action:smartico/loyalty'
      })
    );

    expect(result.current).toEqual({ link: '/casino?sFrame=smartico/loyalty' });
  });
});
