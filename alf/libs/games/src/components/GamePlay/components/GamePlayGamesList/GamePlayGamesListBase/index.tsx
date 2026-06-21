import { useEffect, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink } from '@namespace/i18n';
import Game from '../../../../../common/Game';
import { GamesListCarouselWrapper } from '../../../../../common/GamesListCarousel/GamesListCarouselWrapper';
import GamesSectionHeader from '../../../../../common/GamesSectionHeader';
import { DEMO_MODE } from '../../../../../constants';
import { useGamesControlsZustandCtxActions } from '../../../../../gamesControlsStore';
import {
  useCasinoSettings,
  useGetGameURL,
  useGetLobbyPageUrl
} from '../../../../../hooks';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';

import styles from './index.module.css';

export const GamePlayGamesListBase = ({
  casinoType,
  gamesList,
  title
}: {
  casinoType: CasinoTypeUnion;
  gamesList: INormalizedGame[];
  title: string;
}) => {
  const lobbyPageUrl: string = useGetLobbyPageUrl(casinoType);
  const { serviceName } = useCasinoSettings(casinoType);
  const { isDesktop } = useDeviceStore();

  const getGameURL = useGetGameURL();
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

  const slides = useMemo(
    () =>
      gamesList.map((game, index) => (
        <LocalizedLink
          to={getGameURL({
            gameCode: game.gameId,
            gameProvider: game.providerId,
            playMode: DEMO_MODE,
            serviceURL: lobbyPageUrl,
            type: 'preview'
          })}
          key={game.gameId}
          className={styles.worthAttentionGamesItem}
        >
          <Game
            game={game}
            isWideGame={false}
            showTags={false}
            casinoType={casinoType}
            className={styles.gameCard}
            isDesktop={isDesktop}
            index={index}
            turnOffJackpotTickers={true}
            dontShowGameNameForced={true}
            areGamesControlsHidden={true}
          />
        </LocalizedLink>
      )),
    [casinoType, getGameURL, lobbyPageUrl, gamesList, isDesktop]
  );

  return (
    <Box className={styles.worthAttentionGamesContainer}>
      <GamesSectionHeader title={title} className={styles.gamesSectionHeader} />
      <GamesListCarouselWrapper dataRolePrefix="games">
        {slides}
      </GamesListCarouselWrapper>
    </Box>
  );
};
