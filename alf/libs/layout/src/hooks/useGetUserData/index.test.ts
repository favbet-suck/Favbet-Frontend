import React from 'react';
import { act, renderHook } from '@testing-library/react';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import {
  getSocketInstance,
  socketSend,
  socketSubscribe
} from '@namespace/socket';
import { userActions } from '@namespace/user/src/store';
import { useWidgetStore } from '@namespace/widget';
import { useGetUserData } from './index';

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  setSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    RELOAD_PAGE: 'reload_page'
  },
  LOCAL_STORAGE_KEYS: {
    BETSLIP_LS_STORE: 'BETSLIP_LS_STORE'
  }
}));

jest.mock('@namespace/socket', () => ({
  getSocketInstance: jest.fn(),
  socketSend: jest.fn(),
  socketSubscribe: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  userActions: {
    TELEGRAM_AUTH: jest.fn(() => Promise.resolve()),
    FETCH_USER_DATA: jest.fn(() => Promise.resolve()),
    FETCH_USER_DATA_FOR_WIDGET: jest.fn(() => Promise.resolve())
  }
}));

jest.mock('@namespace/widget', () => {
  const actual = jest.requireActual('@namespace/widget');

  let isWidget = false;

  return {
    ...actual,
    setIsWidgetForTest: (v: boolean) => {
      isWidget = v;
    },
    get IS_WIDGET() {
      return isWidget;
    },
    POST_MESSAGE_TYPES: {
      SSID: 'SSID',
      MOUNT: 'MOUNT'
    },
    usePostMessage: jest.fn(() => ({ postMessage: jest.fn() }))
  };
});

jest.mock('@namespace/telegram-app', () => ({
  useTelegramAppStore: jest.fn(() => ({ initData: undefined }))
}));

type WrapperArgs = {
  initData?: Record<string, unknown>;
};

const makeWrapper =
  ({ initData }: WrapperArgs) =>
  ({ children }: React.PropsWithChildren) => {
    const { useTelegramAppStore } = jest.requireMock('@namespace/telegram-app');

    (useTelegramAppStore as jest.Mock).mockReturnValue({ initData });

    return React.createElement(React.Fragment, null, children);
  };

describe('useGetUserData', () => {
  const socketInstance = { isOpen: false };

  beforeEach(() => {
    jest.clearAllMocks();
    (getSocketInstance as jest.Mock).mockReturnValue(socketInstance);

    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(false);

    useWidgetStore.setState({ token: undefined, ssid: undefined });

    socketInstance.isOpen = false;
  });

  it('subscribes to ssid_update when IS_WIDGET is true', () => {
    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(true);

    const mockSocketSubscribe = socketSubscribe as jest.Mock;
    const mockSocketSend = socketSend as jest.Mock;

    useWidgetStore.setState({ token: 'token' });

    renderHook(() => useGetUserData({ isSocketConnected: true }), {
      wrapper: makeWrapper({
        initData: undefined
      })
    });

    expect(mockSocketSubscribe).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'ssid_update',
        types: ['ssid_update']
      })
    );

    const { callback } = mockSocketSubscribe.mock.calls[0][0];
    callback({ data: { ssid: 'test-ssid' } });

    expect(mockSocketSend).toHaveBeenCalledWith(
      expect.objectContaining({
        cmd: 'do_proto_v1',
        data: expect.any(Object)
      })
    );
    expect(userActions.FETCH_USER_DATA_FOR_WIDGET).toHaveBeenCalled();
  });

  it('reloads the page if FETCH_USER_DATA fails and RELOAD_PAGE is not set', async () => {
    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(false);

    (userActions.FETCH_USER_DATA as jest.Mock).mockRejectedValueOnce(
      new Error('Fetch failed')
    );
    (getSessionStorageValue as jest.Mock).mockReturnValue(false);

    socketInstance.isOpen = true;

    jest.useFakeTimers();

    const reload = jest.fn();
    Object.defineProperty(window, 'location', {
      value: { ...window.location, reload },
      writable: true
    });

    renderHook(() => useGetUserData({ isSocketConnected: true }), {
      wrapper: makeWrapper({
        initData: { someKey: 'someValue' }
      })
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(reload).toHaveBeenCalled();
    expect(setSessionStorageValue).toHaveBeenCalledWith(
      SESSION_STORAGE_KEYS.RELOAD_PAGE,
      true,
      expect.any(Object)
    );

    jest.useRealTimers();
  });

  it('does not reload the page if RELOAD_PAGE is set', async () => {
    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(false);

    (userActions.FETCH_USER_DATA as jest.Mock).mockRejectedValueOnce(
      new Error('Fetch failed')
    );
    (getSessionStorageValue as jest.Mock).mockReturnValue(true);

    socketInstance.isOpen = true;

    jest.useFakeTimers();

    const reload = jest.fn();
    Object.defineProperty(window, 'location', {
      value: { ...window.location, reload },
      writable: true
    });

    renderHook(() => useGetUserData({ isSocketConnected: true }), {
      wrapper: makeWrapper({
        initData: { someKey: 'someValue' }
      })
    });

    act(() => {
      jest.advanceTimersByTime(100);
    });

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(reload).not.toHaveBeenCalled();

    jest.useRealTimers();
  });

  it('fetches user data when socket is connected and initData is not present', () => {
    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(false);

    renderHook(() => useGetUserData({ isSocketConnected: true }), {
      wrapper: makeWrapper({ initData: undefined })
    });

    expect(userActions.FETCH_USER_DATA).toHaveBeenCalled();
  });

  it('does not fetch user data if socket is not connected', () => {
    const { setIsWidgetForTest } = jest.requireMock('@namespace/widget');
    setIsWidgetForTest(false);

    renderHook(() => useGetUserData({ isSocketConnected: false }), {
      wrapper: makeWrapper({ initData: undefined })
    });

    expect(userActions.FETCH_USER_DATA).not.toHaveBeenCalled();
  });
});
