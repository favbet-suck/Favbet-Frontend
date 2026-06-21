import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { Meta } from '@namespace/common';
import {
  useGeneralCollectionsInfoForFiltering,
  useGetURLFilters,
  useScrollToPrevGamesPosition,
  useSingleProviderData
} from '@namespace/games';
import { useI18n } from '@namespace/i18n/src';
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
  const { t } = useI18n();
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);

  const { isCollections, collectionsNameTranslationKey } =
    useGeneralCollectionsInfoForFiltering({
      casinoType,
      selectedProviderId: selectedProvider,
      selectedCategoryId: selectedCategory
    });

  const { providerName } = useSingleProviderData(selectedProvider);

  const onGameClick = (data) => {
    const game = {
      ...data,
      gamePlace: 'Provider'
    };
    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, game);
  };
  const gamesListId = selectedProvider ? `gamesList-${selectedProvider}` : '';

  useScrollToPrevGamesPosition(
    gamesListId,
    isPaginationEnabled,
    casinoType,
    [],
    ['/']
  );

  return (
    <Box direction="column" className={styles.container} gap="s">
      <Meta
        replacers={
          isCollections ? [t(collectionsNameTranslationKey)] : [providerName]
        }
      />
      <GamesHeader
        title={isCollections ? collectionsNameTranslationKey : providerName}
      />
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
