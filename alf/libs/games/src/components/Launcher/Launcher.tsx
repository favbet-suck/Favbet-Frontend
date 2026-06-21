import type React from 'react';
import type { ComponentType } from 'react';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Meta } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { ErrorPage as DefaultErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { useHistory, useRouteParams, useSearchParams } from '@namespace/router';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import {
  useActiveWalletFields,
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { GameCanonicalHead } from '../../common/GameCanonicalHead';
import GameLauncher from '../../common/GameLauncher';
import DemoToRealPlayPopup from '../../common/Modals/DemoToRealPlay';
import { CASINO_TYPE, DEMO_MODE, REAL_MODE } from '../../constants';
import { GamesControlsZustandProvider } from '../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useGetFeedName,
  useGetGameGoBackPath,
  useGetGameURL,
  useGetLobbyPageUrl,
  useInHouseJackpot,
  useLoadCasinoSingleGameData,
  useNavigateToGameLaunch
} from '../../hooks';
import useMandatoryDepositLimitRedirect from '../../hooks/useMandatoryDepositLimitRedirect';
import { useGetJackpotWin } from '../../jackpotsStore';
import { useGetGame, useIsFeedDataLoaded, useProvider } from '../../store';
import { UnavailablePlay } from '../GamePlay/components/CasinoPlay/components/UnavailablePlay';
import { GamePlayCasinoBreadCrumbs } from '../GamePlay/components/GamePlayCasinoBreadCrumbs';
import {
  ProviderGamesSection,
  WorthAttentionGamesSection
} from '../GamePlay/components/GamePlayGamesList';
import { InHouseJackpotWinMessage } from '../Jackpot';
import { MobileLauncherHeader } from './MobileLauncherHeader';
import { LauncherConfigType, LauncherOtherSettingsType } from './types';

import styles from './index.module.css';

// we need to remount Launcher when gameCode is updated in url (each time new game is opened)
const withGameRouteParams = <P extends object>(
  WrappedComponent: ComponentType<P>
) => {
  const ComponentWithGameRouteParams = (props: P) => {
    const { gameCode, provider } = useRouteParams(
      '/:service/show-game/:provider/:gameCode'
    );

    return (
      <WrappedComponent
        {...props}
        key={gameCode}
        gameCode={gameCode}
        provider={provider}
      />
    );
  };

  return ComponentWithGameRouteParams;
};

type LauncherProps = {
  id: string;
  gameCode: string;
  provider: string;
};

const Launcher = ({ id, gameCode, provider }: LauncherProps) => {
  const [isGameLauncherLoaded, setIsGameLauncherLoaded] = useState(false);
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const { config } = useConfig(id);
  const { isMobile } = useDeviceStore();
  const isLoggedIn = useIsLoggedIn();
  const { showInhouseJackpot, casinoType, seoGamesFeed }: LauncherConfigType =
    config;
  const { isCheckingRestrictions } = useMandatoryDepositLimitRedirect();

  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const otherSettings = useOtherSettings();
  const {
    casinoProvidersWithScrolling = [],
    casinoProvidersNoMobileRedirect = [],
    launcherTypeToDisabledProvidersIntegrationsMap,
    isNeedMobileGameRedirect = true,
    areProviderGamesShownOnShowGamePage = false,
    enableLaunchCanonical,
    isDemoToRealPlayPopupEnabled,
    page404Config
  }: LauncherOtherSettingsType = otherSettings;
  const page404Type = page404Config?.casino;
  const { gameGoBackPath } = useGetGameGoBackPath(lobbyPageUrl);
  const feedName = useGetFeedName(casinoType);
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);
  const game = useGetGame(gameCode);

  const providerServiceIdsWithDisabledIntegration =
    launcherTypeToDisabledProvidersIntegrationsMap?.mobileLauncher || [];

  const { isSingleGameDataLoaded } = useLoadCasinoSingleGameData({
    gameId: gameCode,
    providerId: provider,
    casinoType,
    feedName
  });
  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished =
    (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  useInHouseJackpot(showInhouseJackpot, {
    disableJackpotsUpdate: isMobile
  });

  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { launchGameId } = useGetGame(gameCode) || {};
  const { serviceId: providerServiceId, providerName } = useProvider(provider);
  const { replace } = useHistory();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const { userInfoLoaded } = useUserInfoLoaded();

  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode,
    isVerifiedUser
  } = useBlockPlayGameModal();

  const { deposit = 0 } = useActiveWalletFields(['deposit']);

  const { playMode = DEMO_MODE, backTo = '' } = useSearchParams();

  const jackpotWin = useGetJackpotWin();
  const { isLandscape } = useDeviceStore();
  const isAddictedUser = useIsAddictedUser();
  const isUnavailableToPlay =
    (!isFreeToPlayUser &&
      playMode === REAL_MODE &&
      isLoggedIn &&
      userInfoLoaded &&
      gameCode) ||
    (userInfoLoaded && playMode === DEMO_MODE && isAddictedUser && gameCode);
  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);
  const isCasinoMobileRedirectEnabled =
    isGameLoadingFinished &&
    !!providerServiceId &&
    !casinoProvidersNoMobileRedirect.includes(providerServiceId) &&
    !IS_TELEGRAM &&
    isNeedMobileGameRedirect;
  const isDemoMode = playMode === DEMO_MODE;
  const isMobileLauncherHeaderVisible =
    isGameLoadingFinished &&
    !isCasinoMobileRedirectEnabled &&
    !isLandscape &&
    !IS_TELEGRAM;

  const isProviderIntegrationDisabled =
    providerServiceIdsWithDisabledIntegration.includes(providerServiceId);

  const enableCanonicalRedirect =
    enableLaunchCanonical && playMode === DEMO_MODE;

  useEffect(() => {
    if (playMode === REAL_MODE && userInfoLoaded) {
      if (!isLoggedIn && gameCode) {
        replace(
          getGameURL({
            gameCode,
            gameProvider: provider,
            playMode: REAL_MODE,
            serviceURL: lobbyPageUrl,
            type: 'launch',
            backTo
          })
        );
      }
    }
  }, [replace, isLoggedIn, gameCode, userInfoLoaded]);

  const handleRealPlayClick = () => {
    const { isAvailablePlayReal } =
      checkIfAvailableToPlayRealAndHandleBlockerModal?.({
        game,
        serviceURL: lobbyPageUrl,
        isGameOpenedFromLauncher: true
      }) ?? {
        isAvailablePlayReal: true
      };
    if (isAvailablePlayReal) {
      navigateToGameLaunch(
        getGameURL({
          gameCode,
          gameProvider: provider,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: 'launch',
          backTo
        }),
        { isReplace: true }
      );
    }
  };

  const mobileLauncherHeader = isMobileLauncherHeaderVisible && (
    <MobileLauncherHeader
      game={game}
      casinoType={casinoType}
      lobbyPageUrl={lobbyPageUrl}
      isDemoMode={isDemoMode}
      isGuest={!isLoggedIn}
      onRealPlayClick={handleRealPlayClick}
      feedName={feedName}
      isUnavailableToPlay={isUnavailableToPlay}
    />
  );

  if (isCheckingRestrictions) {
    return null;
  }

  if (isGameLoadingFinished && !providerServiceId) {
    return (
      <>
        {mobileLauncherHeader}
        <DefaultErrorPage
          errorCode="404"
          image={
            typeof page404Type?.images === 'object'
              ? (page404Type?.images as unknown as React.ReactElement)
              : undefined
          }
          text={t(page404Type?.text ?? '404page.pageNotFound')}
          link={page404Type?.buttonLink || home}
          buttonText={t(page404Type?.buttonText ?? '404page.home')}
        />
      </>
    );
  }

  return (
    <GamesControlsZustandProvider>
      <GameCanonicalHead enableCanonicalRedirect={enableCanonicalRedirect} />
      <Meta replacers={[game?.gameName, providerName]} />
      {BlockGameModalNode}
      {isDemoToRealPlayPopupEnabled &&
        playMode === DEMO_MODE &&
        !isUnavailableToPlay &&
        (isVerifiedUser || !isLoggedIn) && (
          <DemoToRealPlayPopup
            isGuest={!isLoggedIn}
            deposit={deposit}
            onRealPlayClick={handleRealPlayClick}
          />
        )}
      <div
        className={clsx([
          isMobileLauncherHeaderVisible
            ? styles.wrapperWithHeader
            : styles.wrapper,
          (isCasinoMobileRedirectEnabled || IS_TELEGRAM) &&
            styles.mobileWrapperFullScreen,
          isGameLauncherLoaded && styles.wrapperLauncherLoaded
        ])}
        data-role="mobile-launcher-wrapper"
      >
        {mobileLauncherHeader}

        {jackpotWin && (
          <InHouseJackpotWinMessage
            jackpotWin={jackpotWin}
            className={styles.jackpotWinMessageWrapper}
          />
        )}
        {isUnavailableToPlay ? (
          <UnavailablePlay />
        ) : (
          <GameLauncher
            provider={provider}
            gameId={launchGameId}
            playMode={playMode}
            className={clsx([styles.iframe, styles[provider]])}
            lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
            scrolling={isScrollingEnabled ? 'yes' : 'no'}
            isWithRedirect={isCasinoMobileRedirectEnabled}
            isFullScreenAllowed={isCasinoMobileRedirectEnabled}
            casinoType={casinoType}
            isProviderIntegrationDisabled={isProviderIntegrationDisabled}
            onLauncherSuccess={() => setIsGameLauncherLoaded(true)}
            onLauncherError={() => setIsGameLauncherLoaded(true)}
          />
        )}
        {playMode === DEMO_MODE && (
          <Box className={styles.seoInformation}>
            {seoGamesFeed && game && (
              <WorthAttentionGamesSection
                game={game}
                seoGamesFeed={seoGamesFeed}
                casinoType={casinoType}
              />
            )}
            {areProviderGamesShownOnShowGamePage &&
              game &&
              casinoType === CASINO_TYPE.CASINO && (
                <ProviderGamesSection game={game} casinoType={casinoType} />
              )}
            <GamePlayCasinoBreadCrumbs
              playMode={playMode}
              casinoType={casinoType}
              provider={provider}
              gameName={game?.gameName}
            />
          </Box>
        )}
      </div>
    </GamesControlsZustandProvider>
  );
};

export default withGameRouteParams(Launcher);
