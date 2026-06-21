import { useGeneralRoutes } from '@namespace/cms';
import LobbyWidgetCarousel from '../../libs/games/common/LobbyWidgetCarousel';
import { usePreparePopularSports } from './hooks/usePreparePopularSports';

const PopularSports = () => {
  const { preMatchLobby } = useGeneralRoutes();

  const preparedPopularSports = usePreparePopularSports();

  return (
    <LobbyWidgetCarousel
      showIcons={true}
      link={preMatchLobby}
      items={preparedPopularSports}
      title="casinoGames.sportsSlider.title"
    />
  );
};

export default PopularSports;
