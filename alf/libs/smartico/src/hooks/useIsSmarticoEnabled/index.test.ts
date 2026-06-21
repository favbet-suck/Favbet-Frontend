import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useNativeAppStore } from '@namespace/native-app';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useIsSmarticoEnabled } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/native-app', () => ({
  useNativeAppStore: jest.fn()
}));

const useIsLoggedInMock = useIsLoggedIn as jest.Mock;
jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useIsLoggedIn: jest.fn()
}));

describe('useIsSmarticoEnabled', () => {
  beforeEach(() => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        isSmarticoEnabled: true,
        isSmarticoEnabledForTesters: false
      }
    });

    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      isNativeApp: false,
      nativeAppConfig: {},
      isNativeAppConfigLoaded: true
    });

    useIsLoggedInMock.mockReturnValue(true);
  });

  it('should return true when all conditions are met', () => {
    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: true,
      isSmarticoEnabledInConfiguration: true
    });
  });

  it('should return false when user is not logged in', () => {
    useIsLoggedInMock.mockReturnValue(false);

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: false,
      isSmarticoEnabledInConfiguration: true
    });
  });

  it('should return false when smartico is disabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        isSmarticoEnabled: false,
        isSmarticoEnabledForTesters: false
      }
    });

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: undefined,
      isSmarticoEnabledInConfiguration: undefined
    });
  });

  it('should return true when smartico enabled for testers', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoWidgetSettings: {
        isSmarticoEnabled: true,
        isSmarticoEnabledForTesters: true
      }
    });

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: true,
      isSmarticoEnabledInConfiguration: true
    });
  });

  it('should return false when native app config is empty', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      isNativeApp: false,
      nativeAppConfig: {},
      isNativeAppConfigLoaded: false
    });

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: false,
      isSmarticoEnabledInConfiguration: true
    });
  });

  it('should return false when in native app but smartico is disabled', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      isNativeApp: true,
      nativeAppConfig: {
        smartico: { enable: false }
      },
      isNativeAppConfigLoaded: true
    });

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: false,
      isSmarticoEnabledInConfiguration: true
    });
  });

  it('should return true when in native app and smartico is enabled', () => {
    (useNativeAppStore as unknown as jest.Mock).mockReturnValue({
      isNativeApp: true,
      nativeAppConfig: {
        smartico: { enable: true }
      },
      isNativeAppConfigLoaded: true
    });

    const { result } = renderHook(() => useIsSmarticoEnabled());

    expect(result.current).toEqual({
      isSmarticoActive: true,
      isSmarticoEnabledInConfiguration: true
    });
  });
});
