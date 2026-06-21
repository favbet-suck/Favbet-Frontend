import { useEffect, useMemo } from 'react';
import { useConfig } from '@namespace/cms';
import { useGetFeedName, useIsFeedDataLoaded } from '@namespace/games';
import { scrollTo } from '@namespace/helpers';
import { LINE_KEY } from '@namespace/sports/src';
import { sportsbookActions } from '@namespace/sports/src/store';
import { GameCategories } from './components/GameCategories';
import GamesLayout from './components/GamesLayout';
import { useLoadCasinoGames, useLobbyCategories } from './hooks';

export const MainLobby = ({ id }) => {
  const { config = {} } = useConfig(id);

  const { casinoType, categoryId } = config;

  const feedName = useGetFeedName(casinoType);

  const categories = useLobbyCategories(feedName);

  const isLoaded = useIsFeedDataLoaded(feedName);

  const configCategory = useMemo(
    () => categories?.find((category) => category?.id === categoryId),
    [categories, categoryId]
  );

  return (
    <GamesLayout config={config} skeletonCount={1} isLoading={!isLoaded}>
      <GameCategories
        config={config}
        key={categoryId}
        categories={[configCategory]}
      />
    </GamesLayout>
  );
};

export const MainLobbyLoader = ({ id }) => {
  const { config = {} } = useConfig(id);
  const { casinoType } = config;

  useEffect(() => scrollTo({ timeout: 200, behavior: 'smooth' }), []);

  useEffect(() => {
    sportsbookActions.SET_IS_LINE_CACHED(false, LINE_KEY.TEASERS2);
  }, []);

  useLoadCasinoGames(casinoType);
};
