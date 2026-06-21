import { VIRTUAL_SPORTS_FEED_LOBBY_CATEGORY_ID } from '../../constants';
import { useVirtualSportsStore } from '../../store';
import { VsGameType } from '../../types';
import SportsGrid from './components/SportsGrid';

const SportsLobby = () => {
  const { feed, isLoaded } = useVirtualSportsStore(['feed', 'isLoaded']);
  const { categories, games } = feed;

  const feedLobbyCategory =
    categories.data[VIRTUAL_SPORTS_FEED_LOBBY_CATEGORY_ID];

  const sports: VsGameType[] =
    feedLobbyCategory?.games
      ?.map((gameId: string) => games.data?.[gameId])
      .filter(Boolean) || [];

  return <SportsGrid sports={sports} isLoaded={isLoaded && games.isLoaded} />;
};

export default SportsLobby;
