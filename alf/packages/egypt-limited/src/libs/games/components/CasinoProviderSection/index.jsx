import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  useCasinoSettings,
  useGamesFeed,
  useGetURLFilters,
  useScrollToPrevGamesPosition,
  useSingleProviderData,
  WIDGET_TYPES
} from '@namespace/games';
import { GamesList } from '../GamesList';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

export const CasinoProviderSection = ({
  kind,
  controls,
  games,
  config,
  isPaginationEnabled = false,
  page,
  handlePageChange,
  ...rest
}) => {
  const { casinoType } = config;
  const { collectionFeed: collectionsFeedName } = useCasinoSettings(casinoType);
  const collectionsFeed = useGamesFeed(collectionsFeedName) || {};
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const isCollections = selectedProvider === WIDGET_TYPES.COLLECTIONS;
  const nameTranslationKey =
    collectionsFeed?.categories?.data?.[selectedCategory]?.title;

  const { providerName } = useSingleProviderData(selectedProvider);

  const onGameClick = (data) => {
    const game = {
      ...data,
      gamePlace: 'Provider'
    };
    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, game);
  };
  const gamesListId = selectedProvider ? `gamesList-${selectedProvider}` : '';

  useScrollToPrevGamesPosition(gamesListId, isPaginationEnabled, casinoType);

  return (
    <Box direction="column" className={styles.container} gap="s">
      <GamesHeader title={isCollections ? nameTranslationKey : providerName} />
      <GamesList
        casinoType={casinoType}
        games={games}
        onGameClick={onGameClick}
        config={config}
        controls={controls}
        kind={kind}
        key={gamesListId}
        {...(isPaginationEnabled
          ? {
              page,
              onChangePage: handlePageChange,
              id: gamesListId
            }
          : {})}
        {...rest}
      />
    </Box>
  );
};
