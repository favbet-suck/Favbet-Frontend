import { useEffect } from 'react';
import clsx from 'clsx';
import { isEmpty, uniq } from 'lodash-es';
import { Overlay } from '@alf/uikit';
import { useConfig, useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import {
  DEMO_MODE,
  PureLauncher,
  REAL_MODE,
  useGetFeedName,
  useGetGame,
  useGetGameGoBackPathV2,
  useGetLobbyPageUrl,
  useIsFeedDataLoaded,
  useLoadCasinoSingleGameData,
  useProvider
} from '@namespace/games';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { ErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { useExclusion } from '@namespace/responsible-gambling';
import { useRouteParams, useSearchParams } from '@namespace/router';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { NoData } from '../../../../components/common/NoData';
import { usePlayModeAndGameSetupState } from '../../../../hooks/usePlayModeAndGameSetupState';
import { LauncherHeader } from './LauncherHeader';

import styles from './index.module.css';

const GameLauncher = ({
  gameCode,
  provider,
  casinoType,
  lobbyPageUrl,
  game,
  playMode,
  isGuest,
  isDemoMode,
  isUserSelfExcluded,
  setPlayMode
}) => {
  const otherSettings = useOtherSettings();
  const { casinoProvidersWithScrolling = [], isCasinoMobileRedirectEnabled } =
    otherSettings;
  const { gameGoBackPath } = useGetGameGoBackPathV2(lobbyPageUrl);

  const { launchGameId } = game || {};
  const { serviceId: providerServiceId } = useProvider(provider);
  const { userInfoLoaded } = useUserInfoLoaded();

  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);

  useEffect(() => {
    if (gameCode && userInfoLoaded && playMode === REAL_MODE && !isGuest) {
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.PLAYED_GAMES_LIST,
        uniq(
          [
            gameCode,
            ...getLocalStorageValue(LOCAL_STORAGE_KEYS.PLAYED_GAMES_LIST, [])
          ].slice(0, 20)
        )
      );
    }
  }, [isGuest, gameCode, userInfoLoaded, playMode]);

  return (
    <>
      {!isCasinoMobileRedirectEnabled && (
        <LauncherHeader
          setPlayMode={setPlayMode}
          casinoType={casinoType}
          isDemoMode={isDemoMode}
          isGuest={isGuest}
        />
      )}
      {isUserSelfExcluded && !isDemoMode ? (
        <NoData
          className={styles.selfExcludedUserNitification}
          compensateHeight="b-spacing-xxxl"
          image="general/shield_exclamation"
          titleKey="web.games.blocked.selfexcluded.title"
          hintKey="web.games.blocked.selfexcluded.subtitle"
          buttonHint="web.games.blocked.selfexcluded.button"
          actionUrl={lobbyPageUrl}
        />
      ) : (
        <PureLauncher
          provider={provider}
          gameId={launchGameId}
          gameCode={gameCode}
          playMode={playMode}
          className={styles.iframe}
          lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
          scrolling={isScrollingEnabled ? 'yes' : 'no'}
          isWithRedirect={isCasinoMobileRedirectEnabled}
        />
      )}
    </>
  );
};

const Launcher = ({ id }) => {
  const { config } = useConfig(id);
  const otherSettings = useOtherSettings();
  const isLoggedIn = useIsLoggedIn();
  const { casinoType } = config;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { playMode: playModeFromSearchParams } = useSearchParams();
  const { gameCode, provider } = useRouteParams(
    `/:service/launch/:provider/:gameCode`
  );
  const feedName = useGetFeedName(casinoType);
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);
  const { isCasinoMobileRedirectEnabled } = otherSettings;
  const game = useGetGame(gameCode);

  const { isSingleGameDataLoaded } = useLoadCasinoSingleGameData({
    gameId: gameCode,
    providerId: provider,
    casinoType,
    feedName
  });

  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished =
    (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  const { providerName } = useProvider(game?.provider);
  const { isLoading, isUserSelfExcluded } = useExclusion();

  const [{ playMode }, setPlayMode] = usePlayModeAndGameSetupState({
    casinoType,
    playModeFromSearchParams,
    supportDemo: game?.supportDemo,
    isMobileLauncher: true
  });

  if (isGameLoadingFinished && gameCode && !game) {
    return <ErrorPage errorCode="404" />;
  }

  if (!game || isLoading) {
    return (
      <Overlay classNames={{ wrapperClass: styles.loader }}>
        <Loader />
      </Overlay>
    );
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
        <GameLauncher
          gameCode={gameCode}
          provider={provider}
          casinoType={casinoType}
          lobbyPageUrl={lobbyPageUrl}
          game={game}
          playMode={playMode}
          setPlayMode={setPlayMode}
          isGuest={!isLoggedIn}
          isDemoMode={playMode === DEMO_MODE}
          isUserSelfExcluded={isUserSelfExcluded}
        />
      </div>
    </>
  );
};

export default Launcher;
