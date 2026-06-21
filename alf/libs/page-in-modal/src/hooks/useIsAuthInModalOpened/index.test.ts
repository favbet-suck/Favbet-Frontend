import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { MODAL_QUERY_PARAMETER_NAME, POPUP_TYPES } from '@namespace/helpers';
import { useURLParams } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useIsAuthInModalOpened } from '.';

jest.mock('@namespace/cms');

jest.mock('@namespace/device');

jest.mock('@namespace/router');

jest.mock('@namespace/user/src/store');

const useURLParamsMock = useURLParams as unknown as jest.Mock;
const useGeneralRoutesMock = useGeneralRoutes as unknown as jest.Mock;
const useDeviceStoreMock = useDeviceStore as unknown as jest.Mock;
const useIsLoggedInMock = useIsLoggedIn as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();

  useURLParamsMock.mockReturnValue({});
  useGeneralRoutesMock.mockReturnValue({
    login: '/login',
    register: '/sign-up'
  });
  useDeviceStoreMock.mockReturnValue({
    isDesktop: true
  });
  useIsLoggedInMock.mockReturnValue(true);
});

afterAll(() => {
  jest.useRealTimers();
});

describe('useIsAuthInModalOpened', () => {
  it('should return "false" if there is no search params and no "login" and "register" routes', () => {
    useURLParamsMock.mockReturnValue({});
    useGeneralRoutesMock.mockReturnValue({});

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should return "false" if there is a search params and no "login" and "register" routes', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/login/'
    });
    useGeneralRoutesMock.mockReturnValue({});

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should return "false" if there is a search params but it is not a "login" or "register"', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/some-other-page/'
    });

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should return "true" if there is a "login" search param', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/login/'
    });

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeTruthy();
  });

  it('should return "true" if there is a "register" search param', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/sign-up/'
    });

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeTruthy();
  });

  it('should return "true" if profile menu popup is open on mobile for guest user', () => {
    useURLParamsMock.mockReturnValue({
      popup: POPUP_TYPES.PROFILE_MENU
    });
    useDeviceStoreMock.mockReturnValue({ isDesktop: false });
    useIsLoggedInMock.mockReturnValue(false);

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeTruthy();
  });

  it('should return "false" if profile menu popup is open on desktop for guest user', () => {
    useURLParamsMock.mockReturnValue({
      popup: POPUP_TYPES.PROFILE_MENU
    });
    useDeviceStoreMock.mockReturnValue({ isDesktop: true });
    useIsLoggedInMock.mockReturnValue(false);

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should return "false" if profile menu popup is open on mobile for authenticated user', () => {
    useURLParamsMock.mockReturnValue({
      popup: POPUP_TYPES.PROFILE_MENU
    });
    useDeviceStoreMock.mockReturnValue({ isDesktop: false });
    useIsLoggedInMock.mockReturnValue(true);

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should return "false" if other popup type is open on mobile for guest user', () => {
    useURLParamsMock.mockReturnValue({
      popup: POPUP_TYPES.SPORT_SETTINGS
    });
    useDeviceStoreMock.mockReturnValue({ isDesktop: false });
    useIsLoggedInMock.mockReturnValue(false);

    const { result } = renderHook(() => useIsAuthInModalOpened());
    expect(result.current).toBeFalsy();
  });

  it('should handle empty additional routes array', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/login/'
    });

    const {
      result: { current: result }
    } = renderHook(() => useIsAuthInModalOpened([]));

    expect(result).toBeTruthy();
  });

  it('should work with multiple additional routes', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/reset-password/'
    });

    const {
      result: { current: result }
    } = renderHook(() =>
      useIsAuthInModalOpened(['/forgot-password', '/reset-password'])
    );

    expect(result).toBeTruthy();
  });

  it('should still work with default routes when additional routes are provided', () => {
    useURLParamsMock.mockReturnValue({
      [MODAL_QUERY_PARAMETER_NAME]: '/login/'
    });

    const {
      result: { current: result }
    } = renderHook(() => useIsAuthInModalOpened(['/forgot-password']));

    expect(result).toBeTruthy();
  });
});
