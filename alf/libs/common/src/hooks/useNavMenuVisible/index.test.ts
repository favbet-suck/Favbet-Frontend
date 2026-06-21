import { renderHook } from '@testing-library/react';
import { useNavMenuVisible } from './index';

const mockSetNavMenuVisible = jest.fn();
const mockUseSearchParams = jest.fn();
const mockUseMobileNavMenuSettings = jest.fn();
const mockUseDeviceStore = jest.fn();
const mockUseNativeAppStore = jest.fn();

jest.mock('@namespace/cms', () => ({
  PageContext: jest.requireActual('react').createContext(null),
  useMobileNavMenuSettings: () => mockUseMobileNavMenuSettings()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => mockUseDeviceStore()
}));

jest.mock('@namespace/helpers', () => ({
  MOBILE_MENU_TYPES: { BURGER: 'burger', NAV_MENU: 'nav_menu' },
  POPUP_TYPES_WITHOUT_MENU: { AUTH: 'auth' }
}));

jest.mock('@namespace/native-app/src/store/store', () => ({
  useNativeAppStore: () => mockUseNativeAppStore()
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: () => mockUseSearchParams()
}));

jest.mock('../../store/bottomNavigationMenu', () => ({
  bottomNavigationMenuActions: {
    SET_NAV_MENU_VISIBLE: (...args: string[]) => mockSetNavMenuVisible(...args)
  }
}));

describe('useNavMenuVisible', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseSearchParams.mockReturnValue({ popup: null });
    mockUseMobileNavMenuSettings.mockReturnValue({ mobileMenu: 'nav_menu' });
    mockUseDeviceStore.mockReturnValue({ isDesktop: false });
    mockUseNativeAppStore.mockReturnValue({ isNativeApp: false });
  });

  it('sets nav menu visible when all conditions pass', () => {
    renderHook(() => useNavMenuVisible());

    expect(mockSetNavMenuVisible).toHaveBeenCalledWith(true);
  });

  it('hides nav menu when popup disables it', () => {
    mockUseSearchParams.mockReturnValue({ popup: 'auth' });

    renderHook(() => useNavMenuVisible());

    expect(mockSetNavMenuVisible).toHaveBeenCalledWith(false);
  });
});
