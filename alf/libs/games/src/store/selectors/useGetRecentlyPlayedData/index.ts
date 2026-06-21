import { useMemo } from 'react';
import { useGamesData } from '../useGamesData';
import { useGetIsRecentlyPlayedLoaded } from '../useGetIsRecentlyPlayedLoaded';
import { useGetRecentlyPlayedGamesIds } from '../useGetRecentlyPlayedGamesIds';

export const useGetRecentlyPlayedData = ({
  suggesterServiceEntityName,
  feedName
}: {
  suggesterServiceEntityName: string;
  feedName: string;
}) => {
  const gamesData = useGamesData();

  const isRecentlyPlayedLoaded = useGetIsRecentlyPlayedLoaded(
    suggesterServiceEntityName
  );

  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const recentlyPlayedGames = useMemo(
    () => recentlyPlayedGamesIds.map((gameId) => gamesData[gameId]),
    [gamesData, recentlyPlayedGamesIds]
  );

  return {
    isRecentlyPlayedLoaded,
    recentlyPlayedGames,
    recentlyPlayedGamesIds
  };
};
