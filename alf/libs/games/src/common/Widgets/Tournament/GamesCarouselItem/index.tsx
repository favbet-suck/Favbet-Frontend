import { useCallback, useMemo } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { CASINO_TYPE_MAP, REAL_MODE } from '../../../../constants';
import {
  useCasinoSettings,
  useGetFeedName,
  useGetGameURL,
  useGetLobbyPageUrl
} from '../../../../hooks';
import { useGetRecentlyPlayedGamesIds, useProvider } from '../../../../store';
import type { CasinoTypeUnion, INormalizedGame } from '../../../../types';
import Game from '../../../Game';

import stylesCarousel from '../GamesCarousel/index.module.css';

type Props = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  index: number;
};

export const GamesCarouselItem = ({ game, casinoType, index }: Props) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const logAmplitude = useLogAmplitude();
  const isLoggedIn = useIsLoggedIn();

  const feedName = useGetFeedName(casinoType);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const {
    gameName = '',
    provider = '',
    providerId = '',
    gameId = '',
    launchGameId = '',
    providerName = ''
  } = game || {};

  const gameUrl = getGameURL({
    gameCode: gameId,
    gameProvider: providerId,
    playMode: REAL_MODE,
    serviceURL: lobbyPageUrl,
    type: 'launch'
  });

  const { serviceId } = useProvider(provider);

  const isRecentlyPlayedGame =
    isLoggedIn && recentlyPlayedGamesIds?.includes(gameId);

  const sectionName = useMemo(() => {
    const type = casinoType === 'all' ? 'casino' : casinoType;
    return CASINO_TYPE_MAP[type] || CASINO_TYPE_MAP.casino;
  }, [casinoType]);

  const attributes = useMemo(() => {
    return {
      game_name: gameName,
      game_id: Number(launchGameId),
      provider_name: providerName,
      provider_id: Number(serviceId),
      section_name: sectionName,
      category_name: 'Lobby tournament',
      game_mode: 'real_money',
      ...(isLoggedIn && {
        recently_played: isRecentlyPlayedGame ? 'yes' : 'no'
      })
    };
  }, [
    gameName,
    launchGameId,
    providerName,
    serviceId,
    sectionName,
    isLoggedIn,
    isRecentlyPlayedGame
  ]);

  const onGameClick = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
      attributes
    });
  }, [logAmplitude, attributes]);

  return (
    <Game
      game={game}
      isWideGame={false}
      showTags={false}
      casinoType={casinoType}
      isLaunchOnTap={true}
      className={stylesCarousel.gameItem}
      index={index}
      turnOffJackpotTickers={true}
      dontShowGameNameForced={true}
      link={gameUrl}
      onTapGameClick={onGameClick}
    />
  );
};
