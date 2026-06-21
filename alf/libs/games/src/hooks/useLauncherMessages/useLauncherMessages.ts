import { RefObject, useCallback, useEffect, useMemo, useState } from 'react';
import { isString } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { PROVIDERS_TYPES } from '../../constants';
import { CasinoTypeUnion } from '../../types';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';
import {
  betsoftLauncherControl,
  bingoLauncherControl,
  boomingLauncherControl,
  egtDigitalLauncherControl,
  egtLauncherControl,
  endorphinaLauncherControl,
  oryxLauncherControl,
  pateplayLauncherControl,
  pinnacleLauncherControl,
  playNGoLauncherControl,
  playtechLauncherControl,
  resizeControl,
  stakelogicRlxLauncherControl,
  useBetGamesControl
} from './controls';
import { IframeControlsCallbacks } from './types';
import { useRedirectAfterLogin } from './useRedirectAfterLogin';

const ctOnExitHandler = () => {
  window.history.go(-2);
};

export const handleMessage =
  (
    provider: string,
    callbacks: IframeControlsCallbacks,
    frame: RefObject<HTMLIFrameElement | null>,
    controls: {
      betGamesControl: (
        event: MessageEvent,
        callbacks: IframeControlsCallbacks
      ) => void;
    },
    disabledProviders?: string[]
  ) =>
  (event: MessageEvent) => {
    if (disabledProviders?.includes(provider)) {
      return null;
    }

    switch (provider) {
      case PROVIDERS_TYPES.EGT:
      case PROVIDERS_TYPES.AMUSNET_LIVE:
        return egtLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.BETSOFT:
        return betsoftLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.BOOMING:
        return boomingLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.ORYX:
      case PROVIDERS_TYPES.KALAMBA:
      case PROVIDERS_TYPES.GAMOMAT:
        return oryxLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.CT_ORYX:
        return oryxLauncherControl(event, {
          ...callbacks,
          onExitHandler: ctOnExitHandler
        });
      case PROVIDERS_TYPES.ENDORPHINA:
        return endorphinaLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.BETGAMES:
        return controls?.betGamesControl(event, callbacks);
      case PROVIDERS_TYPES.TVBET:
      case PROVIDERS_TYPES.KENO:
      case PROVIDERS_TYPES.INTERNATIONAL_LOTTERIES:
      case PROVIDERS_TYPES.QUIZ:
      case PROVIDERS_TYPES.GOLDENRACE:
      case PROVIDERS_TYPES.BOOK_OF_SIX:
      case PROVIDERS_TYPES.LUCKY_WHEEL:
        return resizeControl(event, callbacks, frame);
      case PROVIDERS_TYPES.EGT_DIGITAL:
        return egtDigitalLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.PATEPLAY:
        return pateplayLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.STAKELOGIC_RLX:
        return stakelogicRlxLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.PINNACLE:
        return pinnacleLauncherControl(event);
      case PROVIDERS_TYPES.PLAYTECH:
        return playtechLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.PLAYNGO:
        return playNGoLauncherControl(event, callbacks);
      case PROVIDERS_TYPES.BINGO:
        return bingoLauncherControl(event, callbacks);
      default:
        return null;
    }
  };

interface LauncherMessagesProps {
  gameUrl: string;
  provider: string;
  frame: RefObject<HTMLIFrameElement | null>;
  reloadIframe: () => void;
  casinoType?: CasinoTypeUnion;
  isProviderIntegrationDisabled?: boolean;
}

export const useLauncherMessages = (data: LauncherMessagesProps) => {
  const {
    gameUrl,
    provider,
    frame,
    reloadIframe,
    casinoType,
    isProviderIntegrationDisabled
  } = data;
  const { isMobileDevice, isTabletDevice, isIOS } = useDeviceStore();
  const { goBack, push } = useHistory();
  const [height, setHeight] = useState<string | number | null>(null);
  const betGamesControl = useBetGamesControl(frame, casinoType);
  const { isPinnacleIntegrationEnabled = false } = useOtherSettings();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { navigateToLoginWithRedirectUrl } = useRedirectAfterLogin();

  const callbacks = useMemo(
    () => ({
      onExitHandler: goBack,
      setHeightHandler: (value: string | number) =>
        setHeight(isString(value) ? parseInt(value, 10) : value),
      onLaunchHandler: () => {
        const isMobileView = isMobileDevice || isTabletDevice;
        if (isMobileView) {
          scrollTo({ top: isIOS ? 1 : 0 });
        }
      },
      onReloadHandler: () => reloadIframe(),
      onBackToLobby: () => push(lobbyPageUrl),
      onRedirectAfterLogin: navigateToLoginWithRedirectUrl
    }),
    [
      goBack,
      isMobileDevice,
      isTabletDevice,
      isIOS,
      reloadIframe,
      push,
      lobbyPageUrl,
      navigateToLoginWithRedirectUrl
    ]
  );
  const controls = useMemo(
    () => ({
      betGamesControl
    }),
    [betGamesControl]
  );

  const disabledProviders = useMemo(() => {
    const list = [];

    if (!isPinnacleIntegrationEnabled) {
      list.push(PROVIDERS_TYPES.PINNACLE);
    }

    return list;
  }, [isPinnacleIntegrationEnabled]);

  const eventHandler = useCallback(
    (e: MessageEvent) => {
      if (isProviderIntegrationDisabled) {
        return;
      }
      handleMessage(provider, callbacks, frame, controls, disabledProviders)(e);
    },
    [
      provider,
      callbacks,
      frame,
      controls,
      disabledProviders,
      isProviderIntegrationDisabled
    ]
  );

  useEffect(() => {
    if (frame.current && height) {
      frame.current.style.height = `${height}px`;
    }
  }, [frame, height]);

  useEffect(() => {
    window.addEventListener('message', eventHandler, false);
    return () => {
      window.removeEventListener('message', eventHandler);
    };
  }, [gameUrl, eventHandler]);
};
