import { useEffect } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Overlay } from '@alf/uikit';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import {
  DEMO_MODE,
  PureLauncher,
  REAL_MODE,
  useGetFeedName,
  useGetGame,
  useGetGameGoBackPath,
  useGetGameURL,
  useGetLobbyPageUrl,
  useIsFeedDataLoaded,
  useLoadCasinoSingleGameData,
  useProvider,
  useShowDepositPopupOnGamePage
} from '@namespace/games';
import useMandatoryDepositLimitRedirect from '@namespace/games/src/hooks/useMandatoryDepositLimitRedirect';
import {
  CasinoTypeUnion,
  GameModeUnion,
  INormalizedGame
} from '@namespace/games/src/types';
import { useHistory, useRouteParams, useSearchParams } from '@namespace/router';
import {
  useAccountStatuses,
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { ErrorPage } from '../../../../components/ErrorPage';
import { useGameQuickDeposit } from '../../hooks';
import { NotAllowedPlayInfo } from '../NotAllowedPlayInfo';
import { LauncherHeader } from './LauncherHeader';

import styles from './index.module.css';

type GameLauncherProps = {
  gameCode: string;
  provider: string;
  casinoType: CasinoTypeUnion;
  lobbyPageUrl: string;
  game: INormalizedGame;
  playMode: GameModeUnion;
  isGuest: boolean;
  isDemoMode: boolean;
};

const GameLauncher = ({
  gameCode,
  provider,
  casinoType,
  lobbyPageUrl,
  game,
  playMode,
  isGuest,
  isDemoMode
}: GameLauncherProps) => {
  const otherSettings = useOtherSettings();
  const { casinoProvidersWithScrolling = [], isCasinoMobileRedirectEnabled } =
    otherSettings;
  const { gameGoBackPath } = useGetGameGoBackPath(lobbyPageUrl);

  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { launchGameId } = game || {};
  const { serviceId: providerServiceId } = useProvider(provider);
  const { replace } = useHistory();
  const getGameURL = useGetGameURL();
  const { userInfoLoaded } = useUserInfoLoaded();
  useGameQuickDeposit();

  const isUnavailableToPlay =
    !isFreeToPlayUser && playMode === REAL_MODE && !isGuest && userInfoLoaded;
  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);

  useEffect(() => {
    if (isUnavailableToPlay) {
      replace(
        getGameURL({
          gameCode,
          gameProvider: provider,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: 'preview',
          isUnavailableToPlay: true
        })
      );
    }
  }, [
    isFreeToPlayUser,
    playMode,
    gameCode,
    isGuest,
    replace,
    getGameURL,
    provider,
    lobbyPageUrl,
    isUnavailableToPlay,
    userInfoLoaded
  ]);

  useEffect(() => {
    if (playMode === REAL_MODE && userInfoLoaded) {
      if (isGuest && gameCode) {
        replace(
          getGameURL({
            gameCode,
            gameProvider: provider,
            playMode: REAL_MODE,
            serviceURL: lobbyPageUrl,
            type: 'launch'
          })
        );
      }
    }
  }, [replace, isGuest, gameCode, userInfoLoaded]);

  return (
    <>
      {!isCasinoMobileRedirectEnabled && (
        <LauncherHeader
          game={game}
          casinoType={casinoType}
          lobbyPageUrl={lobbyPageUrl}
          isDemoMode={isDemoMode}
          isGuest={isGuest}
        />
      )}
      {!isUnavailableToPlay && (
        <PureLauncher
          provider={provider}
          gameId={launchGameId}
          playMode={playMode}
          className={styles.iframe}
          lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
          scrolling={isScrollingEnabled ? 'yes' : 'no'}
          isWithRedirect={isCasinoMobileRedirectEnabled}
          isFullScreenAllowed={false}
          casinoType={casinoType}
        />
      )}
    </>
  );
};

const Launcher = () => {
  const config = useComponentConfig();
  const otherSettings = useOtherSettings();
  const isLoggedIn = useIsLoggedIn();
  const { casinoType } = config;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { playMode = DEMO_MODE } = useSearchParams();
  const isAddictedUser = useIsAddictedUser();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { isNeedSetupLimits } = useAccountStatuses();
  const { isCheckingRestrictions } = useMandatoryDepositLimitRedirect();
  useShowDepositPopupOnGamePage(playMode);

  const { gameCode, provider } = useRouteParams(
    `/:service/show-game/:provider/:gameCode`
  );
  const feedName = useGetFeedName(casinoType);
  const {
    isCasinoMobileRedirectEnabled,
    isVerificationBeforeLimitFlow = false
  } = otherSettings;
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);

  const { isSingleGameDataLoaded } = useLoadCasinoSingleGameData({
    gameId: gameCode,
    providerId: provider,
    casinoType,
    feedName
  });

  const game = useGetGame(gameCode);
  const isDemoMode = playMode === DEMO_MODE;

  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished =
    (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  const { providerName } = useProvider(game?.provider);

  const isInvalidGame = isGameLoadingFinished && gameCode && !game;
  const isInvalidProvider =
    isGameLoadingFinished && provider !== game?.providerId;

  if (isInvalidGame || isInvalidProvider) {
    return <ErrorPage errorCode="404" />;
  }

  if (!game) {
    return (
      <Overlay classNames={{ wrapperClass: styles.loader }}>
        <Loader />
      </Overlay>
    );
  }
  if (isCheckingRestrictions) {
    return null;
  }

  const metaParams = [game.gameName, providerName];

  return (
    <>
      <Meta replacers={metaParams} isWithOgElements={true} />
      <div
        className={clsx([
          styles.wrapper,
          isCasinoMobileRedirectEnabled && styles.mobileWrapperFullScreen
        ])}
      >
        {isFreeToPlayUser ||
        (playMode === DEMO_MODE && !isAddictedUser) ||
        (!isVerificationBeforeLimitFlow && isNeedSetupLimits) ? (
          <GameLauncher
            gameCode={gameCode}
            provider={provider}
            casinoType={casinoType}
            lobbyPageUrl={lobbyPageUrl}
            game={game}
            playMode={playMode}
            isGuest={!isLoggedIn}
            isDemoMode={isDemoMode}
          />
        ) : (
          <NotAllowedPlayInfo
            header={
              <LauncherHeader
                game={game}
                casinoType={casinoType}
                lobbyPageUrl={lobbyPageUrl}
                isDemoMode={isDemoMode}
                isGuest={!isLoggedIn}
              />
            }
          />
        )}
      </div>
    </>
  );
};

export default Launcher;
