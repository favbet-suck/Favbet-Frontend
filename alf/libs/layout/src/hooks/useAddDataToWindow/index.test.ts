import { renderHook } from '@testing-library/react';
import { useGetAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { socketSend } from '@namespace/socket';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import type { UserState } from '@namespace/user/src/store/types';
import { useAddDataToWindow } from './index';

jest.mock('@namespace/cms');
jest.mock('@namespace/analytics');
jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual<typeof import('@namespace/user/src/store')>(
    '@namespace/user/src/store'
  );
  return {
    ...actual,
    useIsLoggedIn: jest.fn()
  };
});

const useOtherSettingsMocked = useOtherSettings as jest.MockedFunction<
  typeof useOtherSettings
>;
const useGetAmplitudeMocked = useGetAmplitude as jest.MockedFunction<
  typeof useGetAmplitude
>;
const useIsLoggedInMocked = useIsLoggedIn as jest.MockedFunction<
  typeof useIsLoggedIn
>;

type UseGetAmplitudeResult = ReturnType<typeof useGetAmplitude>;

const resetWindow = () => {
  window.FE = window.FE || {};
  delete window.FE.user;
  delete window.FE.socket_send;
  delete window.logAmplitude;
  delete window.isVip;
  delete window.user_id;
  delete window.user_auth;
};

describe('useAddDataToWindow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    resetWindow();

    window.FE.socket_send = socketSend;

    useOtherSettingsMocked.mockReturnValue({ isWindowUserIdDisabled: false });

    useGetAmplitudeMocked.mockReturnValue({
      amplitude: null,
      isUserPropertiesEnabled: false
    });

    useIsLoggedInMocked.mockReturnValue(false);

    useUserStore.setState({} as UserState);
  });

  it('sets window.logAmplitude when amplitude is available', () => {
    const track = jest.fn();

    useGetAmplitudeMocked.mockReturnValue({
      amplitude: { track } as unknown as NonNullable<
        UseGetAmplitudeResult['amplitude']
      >,
      isUserPropertiesEnabled: false
    });

    renderHook(() => useAddDataToWindow());

    expect(window.logAmplitude).toBe(track);
  });

  it('does not set window.logAmplitude when amplitude is null', () => {
    useGetAmplitudeMocked.mockReturnValue({
      amplitude: null,
      isUserPropertiesEnabled: false
    });

    renderHook(() => useAddDataToWindow());

    expect(window.logAmplitude).toBeUndefined();
  });

  it('sets window.FE.user and window.isVip when user exists', () => {
    useUserStore.setState({ id: 123, isVipUser: true });

    renderHook(() => useAddDataToWindow());

    expect(window.FE.user).toEqual(expect.objectContaining({ id: 123 }));
    expect(window.isVip).toBe(true);
  });

  it('sets window.isVip=false when user exists but isVipUser is not provided', () => {
    useUserStore.setState({ id: 123 });

    renderHook(() => useAddDataToWindow());

    expect(window.FE.user).toEqual(expect.objectContaining({ id: 123 }));
    expect(window.isVip).toBe(false);
  });

  it('sets window.user_id and window.user_auth when not disabled and userId exists', () => {
    useUserStore.setState({
      id: 777,
      isVipUser: false
    });
    useIsLoggedInMocked.mockReturnValue(true);
    useOtherSettingsMocked.mockReturnValue({ isWindowUserIdDisabled: false });

    renderHook(() => useAddDataToWindow());

    expect(window.user_id).toBe(777);
    expect(window.user_auth).toBe(true);
  });

  it('does not set window.user_id and window.user_auth when disabled', () => {
    useUserStore.setState({
      id: 777,
      isVipUser: false
    });
    useIsLoggedInMocked.mockReturnValue(true);
    useOtherSettingsMocked.mockReturnValue({ isWindowUserIdDisabled: true });

    renderHook(() => useAddDataToWindow());

    expect(window.user_id).toBeUndefined();
    expect(window.user_auth).toBeUndefined();
  });

  it('does not set window.user_id and window.user_auth when userId is missing', () => {
    useUserStore.setState({ isVipUser: true });
    useIsLoggedInMocked.mockReturnValue(true);
    useOtherSettingsMocked.mockReturnValue({ isWindowUserIdDisabled: false });

    renderHook(() => useAddDataToWindow());

    expect(window.user_id).toBeUndefined();
    expect(window.user_auth).toBeUndefined();
  });

  it('keeps window.FE.socket_send untouched', () => {
    renderHook(() => useAddDataToWindow());

    expect(window.FE.socket_send).toBe(socketSend);
  });
});
