import { useCallback } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useCasinoSettings, useGetFeedName } from '../../../../../hooks';
import {
  useGetRecentlyPlayedGamesIds,
  useProvider
} from '../../../../../store';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';

type UseLogJackpotGameClickArgs = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  categoryName: string;
};

export const useLogJackpotGameClick = ({
  game,
  casinoType,
  categoryName
}: UseLogJackpotGameClickArgs) => {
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
      category_name: categoryName,
      recently_played: isRecentlyPlayedGame ? 'yes' : 'no',
      game_mode: 'real_money'
    };

    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
      attributes,
      isMatchPath: true
    });
  }, [recentlyPlayedGamesIds, game, logAmplitude]);
};
