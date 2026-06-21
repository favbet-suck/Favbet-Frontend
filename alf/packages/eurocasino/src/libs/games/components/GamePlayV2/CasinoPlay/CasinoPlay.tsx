import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { Box, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import {
  DEMO_MODE,
  GamesControlsZustandProvider,
  REAL_MODE,
  useCasinoSettings,
  useGamesControlsZustandCtxActions,
  useGetGameURL,
  useGetLobbyPageUrl,
  useProvider
} from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { promotionsActions } from '@namespace/promotions';
import { useHistory, useSearchParams } from '@namespace/router';
import {
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { TournamentWidget } from '../../Widgets/components/TournamentWidget/index.jsx';
import { GamePlayConfig } from '../types';
import { CasinoPlayGamesSection } from './CasinoPlayGamesSection';
import { LocalGameFrame } from './LocalGameFrame';
import { PlayHeader } from './PlayHeader';

import styles from './index.module.css';

type CasinoPlayProps = {
  config: GamePlayConfig;
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
};

const CasinoPlay = ({ config, game, casinoType }: CasinoPlayProps) => {
  const {
    showTournament = false,
    tournamentFeedName = '',
    tournamentId
  } = config;
  const isLoggedIn = useIsLoggedIn();
  const [errorCode, setErrorCode] = useState('');
  const isAddictedUser = useIsAddictedUser();
  const { isDesktop } = useDeviceStore();
  const { userInfoLoaded } = useUserInfoLoaded();
  const { gameCode = '', service } = useParams();
  const { replace } = useHistory();
  const { playMode = DEMO_MODE } = useSearchParams();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const { casinoFullScreenProviders } = useOtherSettings();
  const { providerName } = useProvider(game?.provider);
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { FETCH_PROMOTIONS, RESET_TOURNAMENTS_SERVICE_INFO } =
    promotionsActions;
  const platform = useGetPlatform();
  const { language } = useI18n();
  const { serviceName } = useCasinoSettings(casinoType);
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true
    }),
    [lobbyPageUrl, serviceName]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  useEffect(() => {
    if (!isAddictedUser && tournamentId) {
      FETCH_PROMOTIONS({ platform, language, promoIds: tournamentId });
    }

    return () => {
      RESET_TOURNAMENTS_SERVICE_INFO();
    };
  }, []);

  useEffect(() => {
    if (game && userInfoLoaded) {
      if (playMode === REAL_MODE && !isLoggedIn) {
        replace(
          getGameURL({
            gameCode,
            gameProvider: game.provider,
            playMode: REAL_MODE,
            serviceURL: lobbyPageUrl,
            type: 'launch'
          })
        );
      } else if (!isDesktop && isFreeToPlayUser) {
        const url = getGameURL({
          gameCode,
          gameProvider: game.provider,
          playMode,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        });
        logAction(LOG_ACTIONS.CASINO_PLAY_DESKTOP_FROM_MOBILE, {
          gameCode,
          gameProvider: game.provider,
          url
        });
        replace(url);
      }
    }
  }, [
    isLoggedIn,
    playMode,
    game,
    service,
    gameCode,
    isDesktop,
    getGameURL,
    lobbyPageUrl,
    replace,
    isFreeToPlayUser,
    userInfoLoaded
  ]);

  if (game) {
    const metaParams = [game.gameName, providerName];

    return (
      <Box direction="column" className={styles.casinoPlay}>
        <Meta replacers={metaParams} isWithOgElements={true} />
        <PlayHeader
          casinoType={casinoType}
          game={game}
          serviceURL={lobbyPageUrl}
        />
        <Box bottom="m" align="center" className={styles.casinoPlayContent}>
          <LocalGameFrame
            mode={playMode}
            game={game}
            setErrorCode={setErrorCode}
            fullScreenProviders={casinoFullScreenProviders}
            lobbyPageUrl={lobbyPageUrl}
          />
        </Box>
        {isDesktop && showTournament && tournamentId && (
          <Box className={styles.tournamentContainer}>
            {/* TODO: rewrite TournamentWidget to ts */}
            <TournamentWidget
              feedName={tournamentFeedName}
              tournamentId={tournamentId}
              config={config}
            />
          </Box>
        )}
        {isDesktop && !errorCode && (
          <CasinoPlayGamesSection casinoType={casinoType} config={config} />
        )}
      </Box>
    );
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.loader }}>
      <Loader />
    </Overlay>
  );
};

const CasinoPlayWrappedWithProvider = (props: CasinoPlayProps) => (
  <GamesControlsZustandProvider>
    <CasinoPlay {...props} />
  </GamesControlsZustandProvider>
);

export default CasinoPlayWrappedWithProvider;
