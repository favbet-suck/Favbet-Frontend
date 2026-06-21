import { useEffect } from 'react';
import { useParams } from 'react-router';
import { uniq } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import {
  REAL_MODE,
  useGetGameURL,
  useGetLobbyPageUrl,
  useProvider
} from '@namespace/games';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useExclusion } from '@namespace/responsible-gambling';
import { useHistory, useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { NoData } from '../../../../../components/common/NoData';
import { usePlayModeAndGameSetupState } from '../../../../../hooks/usePlayModeAndGameSetupState';
import { ProvidersBatchCarousel } from '../../Widgets';
import { CasinoPlayGamesSection } from './CasinoPlayGamesSection';
import { GamesFromProvider } from './GamesFromProvider';
import { LocalGameFrame } from './LocalGameFrame';
import { PlayHeader } from './PlayHeader';

import styles from './index.module.css';

const CasinoPlay = ({ config, game, casinoType, showInhouseJackpot }) => {
  const { hasControls } = config;
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { gameCode, service } = useParams();
  const { replace } = useHistory();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const { casinoFullScreenProviders, areProviderGamesShownOnShowGamePage } =
    useOtherSettings();
  const { playMode: playModeFromSearchParams } = useSearchParams();
  const { providerName } = useProvider(game?.provider);
  const { isLoading, isUserSelfExcluded } = useExclusion();

  const [{ playMode, isGameSetupVisible }, setPlayMode] =
    usePlayModeAndGameSetupState({
      casinoType,
      playModeFromSearchParams,
      supportDemo: game?.supportDemo
    });

  useEffect(() => {
    if (game && userInfoLoaded && playMode === REAL_MODE && isLoggedIn) {
      const playedGamesList = getLocalStorageValue(
        LOCAL_STORAGE_KEYS.PLAYED_GAMES_LIST,
        []
      );

      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.PLAYED_GAMES_LIST,
        uniq([gameCode, ...playedGamesList].slice(0, 20))
      );
    }
  }, [
    isLoggedIn,
    playMode,
    game,
    service,
    gameCode,
    getGameURL,
    lobbyPageUrl,
    replace,
    userInfoLoaded
  ]);

  if (game && !isLoading) {
    const metaParams = [game.gameName, providerName];

    return (
      <>
        <Box direction="column" className={styles.casinoPlay}>
          <Meta replacers={metaParams} isWithOgElements={true} />
          <PlayHeader
            casinoType={casinoType}
            game={game}
            hasControls={hasControls}
            playMode={playMode}
            setPlayMode={setPlayMode}
            serviceURL={lobbyPageUrl}
          />
          {isUserSelfExcluded && playMode === REAL_MODE ? (
            <NoData
              className={styles.selfExcludedUserNitification}
              image="general/shield_exclamation"
              titleKey="web.games.blocked.selfexcluded.title"
              hintKey="web.games.blocked.selfexcluded.subtitle"
              buttonHint="web.games.blocked.selfexcluded.button"
              actionUrl={lobbyPageUrl}
            />
          ) : (
            <Box bottom="m" align="center" className={styles.casinoPlayContent}>
              <LocalGameFrame
                mode={playMode}
                setPlayMode={setPlayMode}
                game={game}
                fullScreenProviders={casinoFullScreenProviders}
                showInhouseJackpot={showInhouseJackpot}
                lobbyPageUrl={lobbyPageUrl}
                isGameSetupVisible={isGameSetupVisible}
              />
            </Box>
          )}
        </Box>
        <Box className={styles.casinoPlayRecommendedWrapper}>
          <Box direction="column" className={styles.casinoPlayRecommended}>
            {areProviderGamesShownOnShowGamePage && (
              // We need this key because GamesFromProvider must fully remount when game changes.
              <GamesFromProvider
                key={game.id}
                game={game}
                casinoType={casinoType}
                config={config}
              />
            )}
            <CasinoPlayGamesSection casinoType={casinoType} config={config} />
            <ProvidersBatchCarousel config={{ casinoType }} />
          </Box>
        </Box>
      </>
    );
  }

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.loader
      }}
    >
      <Loader />
    </Overlay>
  );
};

export default CasinoPlay;
