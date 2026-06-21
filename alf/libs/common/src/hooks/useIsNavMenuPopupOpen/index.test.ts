import { renderHook } from '@testing-library/react';
import { useIsNavMenuPopupOpen } from './index';

const mockUseSearchParams = jest.fn();

jest.mock('@namespace/helpers', () => ({
  POPUP_TYPES: { NAV_MENU: 'nav_menu' }
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: () => mockUseSearchParams()
}));

describe('useIsNavMenuPopupOpen', () => {
  it('returns true when nav menu popup is open', () => {
    mockUseSearchParams.mockReturnValue({ popup: 'nav_menu' });

    const { result } = renderHook(() => useIsNavMenuPopupOpen());

    expect(result.current).toBe(true);
  });

  it('returns false for other popups', () => {
    mockUseSearchParams.mockReturnValue({ popup: 'other' });

    const { result } = renderHook(() => useIsNavMenuPopupOpen());

    expect(result.current).toBe(false);
  });
});
