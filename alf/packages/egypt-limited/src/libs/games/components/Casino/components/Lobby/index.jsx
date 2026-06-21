import { memo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  useGetFeedName,
  useGetPreparedCategories,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import { useLobbyCategories } from '../../hooks';
import { SectionsList } from './components/SectionsList';
import { useOrderedSections } from './hooks/useOrderedSections';

const Lobby = memo(({ config = {} }) => {
  const { casinoType } = config;

  const { casinoLobbyPositions, isCasinoPaginationEnabled = false } =
    useOtherSettings();

  const feedName = useGetFeedName(casinoType);
  const categories = useLobbyCategories(feedName);

  const preparedCategories = useGetPreparedCategories(categories);

  const lobbyId = `${casinoType}-lobby`;

  const orderedSections = useOrderedSections({
    categories: preparedCategories,
    positions: casinoLobbyPositions
  });

  useScrollToPrevGamesPosition(lobbyId, isCasinoPaginationEnabled, casinoType);

  return (
    <SectionsList
      sections={orderedSections}
      config={config}
      lobbyId={lobbyId}
      gap={null}
    />
  );
});

export default Lobby;
