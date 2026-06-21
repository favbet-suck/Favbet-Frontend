import { useEffect, useMemo, useState } from 'react';
import { isEmpty } from 'lodash-es';
import {
  gamesStoreActions,
  useGetLoadFeedProviderGamesCallback,
  useOnLangPlatformChange
} from '@namespace/games';
import { useGamesData, useJackpotGames } from '@namespace/games/src/store';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import { JACKPOT_IDENTIFIERS } from './constants';

const { SET_PROVIDER_JACKPOT_GAMES } = gamesStoreActions;

export const useLoadJackpotByProviderGames = ({
  providerId,
  jackpotIdentifier,
  feedName
}: {
  providerId: string;
  jackpotIdentifier: (typeof JACKPOT_IDENTIFIERS)[keyof typeof JACKPOT_IDENTIFIERS];
  feedName: string;
}) => {
  const gamesList = useGamesData();
  const loadedJackpotGames = useJackpotGames(String(jackpotIdentifier));

  const [jpGamesIds, setJpGamesIds] = useState<string[]>([]);
  const [isProviderGamesLoading, setIsProviderGamesLoading] = useState(false);
  const loadProviderGames = useGetLoadFeedProviderGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    (async () => {
      if (
        !userInfoLoaded ||
        !isEmpty(jpGamesIds) ||
        isProviderGamesLoading ||
        !providerId
      ) {
        return;
      }

      setIsProviderGamesLoading(true);

      if (
        loadedJackpotGames &&
        loadedJackpotGames?.length >= GAMES_LIST_PAGE_SIZE
      ) {
        setJpGamesIds(loadedJackpotGames);
      } else {
        const providerGamesIds = await loadProviderGames({
          feedName,
          id: providerId,
          filter: { offset: 0, limit: GAMES_LIST_PAGE_SIZE }
        });

        SET_PROVIDER_JACKPOT_GAMES({
          jackpotIdentifier,
          gamesIds: providerGamesIds
        });

        setJpGamesIds(providerGamesIds);
      }

      setIsProviderGamesLoading(false);
    })();
  }, [
    feedName,
    isProviderGamesLoading,
    jackpotIdentifier,
    jpGamesIds,
    loadProviderGames,
    loadedJackpotGames,
    providerId,
    userInfoLoaded
  ]);

  useOnLangPlatformChange(() => {
    SET_PROVIDER_JACKPOT_GAMES({
      jackpotIdentifier,
      gamesIds: []
    });
    setJpGamesIds([]);
  });

  const jpGames = useMemo(
    () => jpGamesIds.map((gameId) => gamesList[gameId]).filter(Boolean),
    [gamesList, jpGamesIds]
  );

  return jpGames;
};
