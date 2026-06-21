import { RefObject } from 'react';
import { act, renderHook } from '@testing-library/react';
import { scrollTo } from '@namespace/helpers';
import { IframeControlsCallbacks } from '../../types';
import { useBetGamesControl } from '../useBetGamesControl';

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {
    COEF_TYPE: 'COEF_TYPE'
  },
  getLocalStorageValue: jest.fn(),
  scrollTo: jest.fn(),
  invertObjectSafely: jest.fn()
}));

jest.mock('../../utils', () => ({
  parseEventData: jest.fn((data) => data)
}));

describe('useBetGamesControl', () => {
  const mockOnExitHandler = jest.fn();
  const mockSetHeightHandler = jest.fn();
  const mockOnLaunchHandler = jest.fn();
  const mockOnReloadHandler = jest.fn();
  const mockOnBackToLobby = jest.fn();

  const callbacks: IframeControlsCallbacks = {
    onExitHandler: mockOnExitHandler,
    setHeightHandler: mockSetHeightHandler,
    onLaunchHandler: mockOnLaunchHandler,
    onReloadHandler: mockOnReloadHandler,
    onBackToLobby: mockOnBackToLobby
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('sets height when data.height exists and casinoType is undefined', () => {
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = { data: { data: { height: 500 } } } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(mockSetHeightHandler).toHaveBeenCalledWith(500);
  });

  it('does not set height when casinoType is provided', () => {
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame, 'casino'));

    const event = { data: { data: { height: 500 } } } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(mockSetHeightHandler).not.toHaveBeenCalled();
  });

  it('sets height when type is newHeight and payload.height exists', () => {
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = {
      data: { type: 'newHeight', payload: { height: 600 } }
    } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(mockSetHeightHandler).toHaveBeenCalledWith(600);
  });

  it('posts viewport info when type is getViewPort', () => {
    const postMessageMock = jest.fn();
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = {
      data: { type: 'getViewPort' },
      source: { postMessage: postMessageMock }
    } as unknown as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(postMessageMock).toHaveBeenCalledWith(
      expect.stringContaining('"type":"getViewPort"'),
      { targetOrigin: '*' }
    );
  });

  it('calls scrollTo when type is scrollTo', () => {
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = {
      data: { type: 'scrollTo', payload: { scrollTo: 300 } }
    } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(scrollTo).toHaveBeenCalledWith({ top: 300 });
  });

  it('calls scrollTo with iframe offset when type is iframeTop', () => {
    const frame = {
      current: { offsetTop: 100 }
    } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = {
      data: { type: 'iframeTop', payload: { topOffset: '50' } }
    } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(scrollTo).toHaveBeenCalledWith({ top: 150 });
  });

  it('adds scroll listener when type is subscribeScroll', () => {
    const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    const frame = { current: {} } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = { data: { type: 'subscribeScroll' } } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    );
  });

  it('removes scroll listener when type is unsubscribeScroll', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    const frame = { current: {} } as RefObject<HTMLIFrameElement>;
    const { result } = renderHook(() => useBetGamesControl(frame));

    const event = { data: { type: 'unsubscribeScroll' } } as MessageEvent;

    act(() => {
      result.current(event, callbacks);
    });

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    );
  });
});
