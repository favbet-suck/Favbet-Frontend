import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useSearchParams } from '@namespace/router';
import {
  JackpotInGameToggleBlock,
  JackpotInHouseInGame
} from '../../components/Jackpot';
import { useGetGameGoBackPath } from '../../hooks';
import { useProvider } from '../../store';
import { LauncherTypeToDisabledProvidersIntegrationsMapType } from '../../types';
import GameLauncher from '../GameLauncher';
import { ILocalGameFrameProps } from './types';

import styles from './index.module.css';

const LocalGameFrame: React.FC<ILocalGameFrameProps> = ({
  mode,
  fullScreenProviders = [],
  game,
  showInhouseJackpot,
  gameOverlayComponent = null,
  lobbyPageUrl,
  isFullscreen,
  casinoType
}) => {
  const [settings = {}]: [
    | {
        otherSettings?: {
          casinoProvidersWithScrolling?: string[];
          launcherTypeToDisabledProvidersIntegrationsMap?: LauncherTypeToDisabledProvidersIntegrationsMapType;
        };
      }
    | undefined
  ] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings;
  const {
    casinoProvidersWithScrolling = [],
    launcherTypeToDisabledProvidersIntegrationsMap
  } = otherSettings;
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
  const { provider = '' } = useParams();
  const { playMode } = useSearchParams();
  const { serviceId: providerServiceId } = useProvider(game?.provider);
  const [launcherErrorCode, setLauncherErrorCode] = useState('');
  const isJackpotVisible =
    isDesktop && showInhouseJackpot && !launcherErrorCode;
  const [isJackpotOpened, setIsJackpotOpened] = useState(!!isJackpotVisible);

  const providerServiceIdsWithDisabledIntegration =
    launcherTypeToDisabledProvidersIntegrationsMap?.desktopLauncher || [];

  const isProviderIntegrationDisabled =
    providerServiceIdsWithDisabledIntegration.includes(providerServiceId);

  useEffect(() => {
    setIsJackpotOpened(isJackpotVisible);
  }, [isJackpotVisible]);

  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);
  const { gameGoBackPath } = useGetGameGoBackPath(lobbyPageUrl);

  const handleToggleJackpot = () =>
    setIsJackpotOpened((prevIsOpened) => !prevIsOpened);

  return (
    <Box
      className={clsx([
        isFullscreen ? styles.fullscreenWrapper : styles.wrapper,
        isJackpotOpened && !isFullscreen && styles.wrapperOpenedJackpot,
        !isJackpotOpened &&
          (isFullscreen
            ? styles.fullscreenWrapperClosedJackpot
            : styles.wrapperClosedJackpot)
      ])}
      data-role="casino-play-game-section-wrapper"
    >
      <Box
        className={clsx([
          isFullscreen &&
            (isJackpotOpened
              ? styles.gameContentWrapperOpenedJackpot
              : styles.gameContentWrapperClosedJackpot)
        ])}
        data-role="casino-play-game-section-container"
      >
        {gameOverlayComponent}
        <GameLauncher
          className={clsx([
            styles.iframe,
            isJackpotOpened &&
              (isFullscreen
                ? styles.fullscreenIframeJackpot
                : styles.iframeOpenedJackpot),
            !isJackpotOpened &&
              (isFullscreen
                ? styles.fullscreenIframeJackpot
                : styles.iframeClosedJackpot)
          ])}
          gameId={game?.launchGameId}
          isFullScreenAllowed={fullScreenProviders.includes(providerServiceId)}
          isWithRedirect={false}
          playMode={mode || playMode}
          provider={provider}
          lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
          scrolling={isScrollingEnabled ? 'yes' : 'no'}
          classNames={{
            loaderWrapper: isFullscreen
              ? styles.fullscreenLoaderWrapper
              : styles.loaderWrapper,
            errorWrapper: isFullscreen
              ? styles.fullscreenErrorWrapper
              : styles.errorWrapper
          }}
          onLauncherError={(err) => setLauncherErrorCode(err)}
          casinoType={casinoType}
          isProviderIntegrationDisabled={isProviderIntegrationDisabled}
        />
        {isJackpotVisible && (
          <JackpotInGameToggleBlock
            isJackpotOpened={isJackpotOpened}
            onToggle={handleToggleJackpot}
          />
        )}
      </Box>
      {isJackpotVisible && isJackpotOpened && <JackpotInHouseInGame />}
    </Box>
  );
};

export default LocalGameFrame;
