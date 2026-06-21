import React, { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Box, Overlay } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Loader } from '@namespace/common';
import {
  FORM_FACTORS_MAP,
  getFormFactor,
  useDeviceStore
} from '@namespace/device';
import { IS_PRERENDER } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useURLParams } from '@namespace/router';
import { useColorScheme } from '@namespace/themes';
import {
  useIsFreeToPlayUser,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import {
  DEMO_MODE,
  DIRECT_URL_PROVIDERS,
  IETF_LOCALES_FOR_LAUNCH
} from '../../constants';
import {
  getLaunchGameUrl,
  useBlockScreenFromSleepMode,
  useGameRgSocketError,
  useLauncherMessages
} from '../../hooks';
import { useProvider } from '../../store';
import { GameError } from './GameError/connector';
import GameIframe from './GameIframe';
import { IGameLauncherProps } from './types';

import styles from './index.module.css';

const GameLauncher: React.FC<IGameLauncherProps> = ({
  playMode,
  className = '',
  provider,
  gameId,
  lobbyUrl = window.location.origin,
  isService = false,
  isFullScreenAllowed = true,
  isWithRedirect = true,
  scrolling = 'no',
  classNames = {
    loaderWrapper: '',
    errorWrapper: ''
  },
  onLauncherError = () => {},
  onLauncherSuccess = () => {},
  casinoType,
  gameErrorProps,
  isProviderIntegrationDisabled
}) => {
  const { deposit } = useGeneralRoutes();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { deviceFormFactor } = useDeviceStore();
  const {
    casinoIframeAllowProviders,
    casinoProvidersWithSleepModeBlocked,
    isUseDepositModal = false
  } = useOtherSettings();
  // todo do we really need this one at all?
  const formFactor = getFormFactor(deviceFormFactor);
  const { language } = useI18n();
  const frame = useRef<HTMLIFrameElement>(null);
  const { colorScheme } = useColorScheme();
  const [gameUrl, setGameUrl] = useState('');
  const [gameContent, setGameContent] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [iframeKey, setIframeKey] = useState(0);
  const RELOAD_IFRAME_PARAM = 'reload-iframe';
  const { redirectUrl = '', [RELOAD_IFRAME_PARAM]: needReloadIframe } =
    useURLParams();
  const userId = useUserStore('id');
  const { userInfoLoaded } = useUserInfoLoaded();
  const reloadIframe = useCallback(() => setIframeKey((prev) => prev + 1), []);

  const { serviceId: providerServiceId } = useProvider(provider);

  const isSleepModeBlocked =
    casinoProvidersWithSleepModeBlocked.includes(providerServiceId);

  const onIHubRgNotification = (notificationType: string) => {
    setErrorCode(notificationType);
    onLauncherError(notificationType);
  };
  useGameRgSocketError(onIHubRgNotification);

  useLauncherMessages({
    gameUrl,
    provider,
    frame,
    reloadIframe,
    casinoType,
    isProviderIntegrationDisabled
  });

  useBlockScreenFromSleepMode(isSleepModeBlocked);

  useEffect(() => {
    if (needReloadIframe) {
      reloadIframe();
    }
  }, [needReloadIframe, reloadIframe]);

  useEffect(() => {
    if (
      gameId &&
      provider &&
      userInfoLoaded &&
      playMode !== undefined &&
      !redirectUrl
    ) {
      const theme = colorScheme?.selectedColorMode;
      const depositUrl = isUseDepositModal
        ? (() => {
            const url = new URL(window.location.href);
            if (playMode) {
              url.searchParams.set('playMode', String(playMode));
            }
            url.hash = `${RELOAD_IFRAME_PARAM}=true&page-in-modal=%2Fdeposit-modal%2F`;
            return url.toString();
          })()
        : `${window.location.origin}${deposit}`;

      const launchParams = {
        demo: playMode === DEMO_MODE || !isFreeToPlayUser,
        locale:
          IETF_LOCALES_FOR_LAUNCH[
            language as keyof typeof IETF_LOCALES_FOR_LAUNCH
          ] || 'en-US',
        lobbyUrl,
        platform: formFactor,
        gameId,
        depositUrl,
        userId,
        theme
      };
      getLaunchGameUrl(launchParams)
        .then(({ launchUrl, url, content }) => {
          const gameLaunchUrl = DIRECT_URL_PROVIDERS.includes(provider)
            ? launchUrl
            : url;

          // @todo replace this logic only for casino, mb send params isCasino only
          if (!isService && url && formFactor !== FORM_FACTORS_MAP.DESKTOP) {
            const isRedirect = url.slice(0, 4) === 'http';
            if (isRedirect && isWithRedirect) {
              window.location.replace(url);
            } else {
              setGameUrl(url);
            }
          } else {
            setGameUrl(gameLaunchUrl || '');
          }

          setGameContent(content || '');
          onLauncherSuccess();
        })
        .catch((error) => {
          const catchedErrorCode = error?.launchGameErrorCode || 'noErrorCode';
          setErrorCode(catchedErrorCode);
          onLauncherError(catchedErrorCode);
        });
    }
    return () => {
      setErrorCode('');
    };
  }, [
    provider,
    playMode,
    language,
    isFreeToPlayUser,
    userId,
    gameId,
    isUseDepositModal,
    userInfoLoaded
  ]);

  if ((!gameUrl && !gameContent && !errorCode) || IS_PRERENDER) {
    return (
      <div
        className={`${styles.loaderContainer} ${classNames.loaderWrapper}`}
        data-role="game-launcher-loader-wrapper"
      >
        <Overlay>
          <Loader />
        </Overlay>
      </div>
    );
  }

  if (errorCode) {
    return (
      <Box
        className={clsx([styles.errorWrapper, classNames.errorWrapper])}
        data-role="game-launcher-error-wrapper"
      >
        <GameError errorCode={errorCode} {...gameErrorProps} />
      </Box>
    );
  }

  const iframeAllowProps = casinoIframeAllowProviders?.[providerServiceId]
    ? { allow: casinoIframeAllowProviders[providerServiceId] }
    : {};

  return (
    <GameIframe
      key={iframeKey}
      src={gameUrl}
      content={gameContent}
      className={className}
      ref={frame}
      scrolling={scrolling}
      allowFullScreen={isFullScreenAllowed}
      {...iframeAllowProps}
    />
  );
};

export default GameLauncher;
