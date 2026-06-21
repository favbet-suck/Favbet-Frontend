import { RefObject } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { PROVIDERS_TYPES } from '../../../../constants';
import { IframeControlsCallbacks } from '../../types';
import { handleMessage, useLauncherMessages } from '../../useLauncherMessages';
import { EGT_COMMANDS } from '../egtLauncherControl';
import {
  actionValue,
  egtMessages,
  height,
  heightResizeMessages,
  oryxMessages
} from '../mocks';
import { ORYX_EVENTS } from '../oryxLauncherControl';
import { PLAY_N_GO_EVENTS } from '../playNGoLauncherControl';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'SiteSettingsContext':
        return [{ gamesServices: [] }];

      default:
        return undefined;
    }
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({
    goBack: jest.fn(),
    push: jest.fn(),
    replace: jest.fn()
  })
}));

jest.mock('@namespace/helpers', () => ({
  scrollTo: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/constants'),
  ...jest.requireActual('@namespace/helpers/src/utils/storage'),
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: () => ({
    casinoSettings: {
      casino: {}
    }
  }),
  useComponentConfig: () => ({
    pageGeneralRouteName: 'casino'
  }),
  useGeneralRoutes: jest.fn().mockReturnValue({
    login: '/login',
    casino: '/casino/lobby',
    sports: '/sports/lobby'
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/user', () => ({}));

function createIframeRef(
  style: Partial<CSSStyleDeclaration> = {}
): RefObject<HTMLIFrameElement> {
  const iframe = document.createElement('iframe');
  Object.assign(iframe.style, style);

  return { current: iframe };
}

const mockRef = createIframeRef();

describe('games/hooks/useLauncherMessages', () => {
  const renderMessagesHook = ({ provider = '', deviceValue = {} }) => {
    jest.mocked(useDeviceStore).mockReturnValue({
      isMobileDevice: false,
      isTabletDevice: false,
      isIOS: false,
      ...deviceValue
    });

    return global.renderHookWithProps({
      getHook: () =>
        useLauncherMessages({
          provider,
          gameUrl: 'https://provider.com/gameUrl',
          frame: mockRef,
          reloadIframe: jest.fn()
        })
    });
  };

  it('should set frame height from event data', () => {
    renderMessagesHook({
      provider: PROVIDERS_TYPES.TVBET
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', heightResizeMessages.height)
      );
    });
    expect(mockRef.current?.style.height).toBe(`${height}px`);
  });

  it('should set frame height from event data with resize action', () => {
    renderMessagesHook({
      provider: PROVIDERS_TYPES.TVBET
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', heightResizeMessages['game.resize.height'])
      );
    });
    expect(mockRef.current?.style.height).toBe(actionValue);
  });

  it('should call goBack on exit event', () => {
    const { goBack } = useHistory();
    renderMessagesHook({
      provider: PROVIDERS_TYPES.EGT
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', egtMessages[EGT_COMMANDS.EXIT])
      );
    });
    expect(goBack).toHaveBeenCalledTimes(1);
  });

  it('should scroll window on launch event on mobile device', () => {
    renderMessagesHook({
      provider: PROVIDERS_TYPES.ORYX,
      deviceValue: { isMobileDevice: true }
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', oryxMessages[ORYX_EVENTS.LOAD_START])
      );
    });
    expect(scrollTo).toHaveBeenCalledTimes(1);
  });

  it('should scroll window on launch event on tablet device', () => {
    renderMessagesHook({
      provider: PROVIDERS_TYPES.ORYX,
      deviceValue: { isTabletDevice: true }
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', oryxMessages[ORYX_EVENTS.LOAD_START])
      );
    });
    expect(scrollTo).toHaveBeenCalledWith({ top: 0 });
  });

  it('should scroll window on launch event on iOS device', () => {
    renderMessagesHook({
      provider: PROVIDERS_TYPES.ORYX,
      deviceValue: { isTabletDevice: true, isIOS: true }
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', oryxMessages[ORYX_EVENTS.LOAD_START])
      );
    });
    expect(scrollTo).toHaveBeenCalledWith({ top: 1 });
  });

  it('handleMessage for unknown provider should return null', () => {
    const result = handleMessage(
      'abrakadabra',
      {} as IframeControlsCallbacks,
      mockRef,
      { betGamesControl: () => {} }
    )({} as MessageEvent);
    expect(result).toBe(null);
  });

  it('handleMessage for disabled provider should return null', () => {
    const result = handleMessage(
      'abrakadabra',
      {} as IframeControlsCallbacks,
      mockRef,
      { betGamesControl: () => {} },
      ['abrakadabra']
    )({} as MessageEvent);
    expect(result).toBe(null);
  });

  it('should go back in history on ORYX_EVENTS.CLOSE event', () => {
    const historySpy = jest.spyOn(window.history, 'go');
    renderMessagesHook({
      provider: PROVIDERS_TYPES.CT_ORYX
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', oryxMessages[ORYX_EVENTS.CLOSE])
      );
    });
    expect(historySpy).toHaveBeenCalled();
  });

  it('should go back in history on PLAY_N_GO_EVENTS.BACK_TO_LOBBY event', () => {
    const { push } = useHistory();
    renderMessagesHook({
      provider: PROVIDERS_TYPES.PLAYNGO
    });
    act(() => {
      fireEvent(
        window,
        new MessageEvent('message', {
          data: { event: PLAY_N_GO_EVENTS.BACK_TO_LOBBY }
        })
      );
    });
    expect(push).toHaveBeenCalled();
  });
});
