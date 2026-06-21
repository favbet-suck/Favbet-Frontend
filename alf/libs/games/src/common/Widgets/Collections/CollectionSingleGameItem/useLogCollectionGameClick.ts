import { useCallback } from 'react';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { CATEGORY_SLOTS_COLLECTIONS } from '../../../../constants';
import { useCasinoSettings, useGetFeedName } from '../../../../hooks';
import {
  useGetRecentlyPlayedGamesIds,
  useProvider
} from '../../../../store/selectors';
import { CasinoTypeUnion, INormalizedGame } from '../../../../types';

type UseLogCollectionGameClickArgs = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  collectionName: string;
};

export const useLogCollectionGameClick = ({
  game,
  casinoType,
  collectionName
}: UseLogCollectionGameClickArgs) => {
  const logAmplitude = useLogAmplitude();
  const feedName = useGetFeedName(casinoType);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );
  const { serviceId } = useProvider(game.provider);

  return useCallback(() => {
    const isRecentlyPlayedGame = recentlyPlayedGamesIds?.includes(game.gameId);
    const attributes = {
      game_name: game.gameId,
      game_id: Number(game.launchGameId),
      provider_name: game.providerId,
      provider_id: Number(serviceId),
      section_name: 'casino',
      category_name: CATEGORY_SLOTS_COLLECTIONS,
      recently_played: isRecentlyPlayedGame ? 'yes' : 'no',
      game_mode: 'real_money',
      collection_name: collectionName
    };

    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
      attributes,
      isMatchPath: true
    });

    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
      casinoProvider: game.provider,
      casinoType,
      gameName: game.gameCode,
      isDemo: false,
      casinoCategory: CATEGORY_SLOTS_COLLECTIONS,
      collectionName,
      gamePlace: 'Lobby',
      launchGameId: game.launchGameId
    });
  }, [recentlyPlayedGamesIds, game, logAmplitude]);
};
