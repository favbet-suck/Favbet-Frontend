import { useConfig, useOtherSettings } from '@namespace/cms';
import {
  GamesControlsZustandProvider,
  useGetFeedName,
  useGetPreparedCategories,
  useLoadCasinoFeed
} from '@namespace/games';
import { useResetDataOnLangPlatformChange } from '@namespace/games/src/hooks/useResetDataOnLangPlatformChange';
import { useLocation } from '@namespace/i18n';
import Games from '../Casino/components/Games';
import { SectionsList } from '../Casino/components/Lobby/components/SectionsList';
import { useFilterCategories } from '../Casino/components/Lobby/hooks/useFilterCategories';
import { useOrderedSections } from '../Casino/components/Lobby/hooks/useOrderedSections';
import { useLobbyCategories } from '../Casino/hooks';
import { useLoadLobbyGames } from './hooks';

const LobbyGames = ({ config, isLoaded, categoriesIds, pathname }) => {
  const { casinoType } = config;

  const { mainLobbyPositions } = useOtherSettings();
  const feedName = useGetFeedName(casinoType);
  useLoadCasinoFeed({
    feedNames: feedName
  });

  const categories = useLobbyCategories(feedName);

  const filteredCategories = useFilterCategories({
    categories,
    categoriesIds
  });

  const preparedCategories = useGetPreparedCategories(filteredCategories);

  const orderedSections = useOrderedSections({
    categories: preparedCategories,
    positions: mainLobbyPositions
  });

  return (
    <Games config={config} isLoading={!isLoaded} pathname={pathname}>
      <SectionsList
        sections={orderedSections}
        config={config}
        lobbyId={`${casinoType}-lobby`}
        gap={null}
      />
    </Games>
  );
};
const LobbyGamesRouteWrapperWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <LobbyGamesRouteWrapper {...props} />
  </GamesControlsZustandProvider>
);

const LobbyGamesRouteWrapper = ({ id }) => {
  const { pathname } = useLocation();

  const { config = {} } = useConfig(id);

  useResetDataOnLangPlatformChange();

  const { isLoaded, categoriesIds } = useLoadLobbyGames(config);

  return (
    <LobbyGames
      config={config}
      isLoaded={isLoaded}
      pathname={pathname}
      categoriesIds={categoriesIds}
    />
  );
};

export default LobbyGamesRouteWrapperWithProvider;
