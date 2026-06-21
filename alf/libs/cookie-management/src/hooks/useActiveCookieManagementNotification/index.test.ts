import { useCookieManagementEnabled, useOtherSettings } from '@namespace/cms';
import { useCookieManagementStore } from '../../store';
import { useActiveCookieManagementNotification } from './index';

jest.mock('@namespace/cms', () => ({
  useCookieManagementEnabled: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('../../store', () => ({
  useCookieManagementStore: jest.fn()
}));

const mockUseCookieManagementStore =
  useCookieManagementStore as jest.MockedFunction<
    typeof useCookieManagementStore
  >;
const mockUseCookieManagementEnabled =
  useCookieManagementEnabled as jest.MockedFunction<
    typeof useCookieManagementEnabled
  >;
const mockUseOtherSettings = useOtherSettings as jest.MockedFunction<
  typeof useOtherSettings
>;

describe('cookie-management/hooks/useActiveCookieManagementNotification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return false when customizeCookie is true', () => {
    mockUseCookieManagementStore.mockReturnValue({
      customizeCookie: true,
      cookieManagementType: null
    });
    mockUseCookieManagementEnabled.mockReturnValue(true);
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isNotificationCookieManagement: true
      }
    });

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useActiveCookieManagementNotification()
    });

    expect(result.result.current).toBe(false);
  });

  it('should return false when cookieManagementEnabled is false', () => {
    mockUseCookieManagementStore.mockReturnValue({
      customizeCookie: false,
      cookieManagementType: null
    });
    mockUseCookieManagementEnabled.mockReturnValue(false);
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isNotificationCookieManagement: true
      }
    });

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useActiveCookieManagementNotification()
    });

    expect(result.result.current).toBe(false);
  });

  it('should return false when isNotificationCookieManagement is false', () => {
    mockUseCookieManagementStore.mockReturnValue({
      customizeCookie: false,
      cookieManagementType: null
    });
    mockUseCookieManagementEnabled.mockReturnValue(true);
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isNotificationCookieManagement: false
      }
    });

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useActiveCookieManagementNotification()
    });

    expect(result.result.current).toBe(false);
  });

  it('should return false when multiple conditions are not met', () => {
    mockUseCookieManagementStore.mockReturnValue({
      customizeCookie: true,
      cookieManagementType: 'analytical'
    });
    mockUseCookieManagementEnabled.mockReturnValue(false);
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isNotificationCookieManagement: false
      }
    });

    const result = global.renderHookWithProps({
      providers: [],
      getHook: () => useActiveCookieManagementNotification()
    });

    expect(result.result.current).toBe(false);
  });
});
