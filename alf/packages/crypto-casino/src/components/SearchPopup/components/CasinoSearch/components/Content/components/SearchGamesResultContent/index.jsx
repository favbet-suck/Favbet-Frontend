import { Box } from '@alf/uikit';
import { InfiniteLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { gamesPlaceholder, ROWS_WITH_GAMES } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { GamesSection } from '../../../../../../../../libs/games/components/GamesSection';
import { NotFoundLabel } from '../../../../../../common/NotFoundLabel';
import { FILTER_TYPES } from '../../../../../../constants';

import styles from './index.module.css';

export const SearchGamesResultContent = ({
  gamesResult = [],
  loadGames,
  isLoading,
  config,
  debouncedQuery,
  onGameClick,
  totalGames,
  providers,
  categories,
  setProviders,
  setCategories,
  isSearchModal
}) => {
  const { t } = useI18n();

  const { isDesktop } = useDeviceStore();

  const handleClearAll = () => {
    setProviders([]);
    setCategories([]);
  };

  const handleDeleteParam = (type, id) => {
    if (type === FILTER_TYPES.PROVIDER) {
      setProviders((prev) => prev.filter((item) => item !== id));
    } else if (type === FILTER_TYPES.CATEGORIES) {
      setCategories((prev) => prev.filter((item) => item !== id));
    }
  };

  if (
    !isLoading &&
    !gamesResult.length &&
    debouncedQuery.length > 2 &&
    !isSearchModal
  ) {
    return <NotFoundLabel />;
  }

  const showPlaceholder = isLoading && !gamesResult?.length;

  return (
    <Box bottom="ms">
      <InfiniteLoader
        onLoadMore={loadGames}
        className={styles.sectionWrapper}
        isLoading={isLoading}
        strobeInterval={1000}
      >
        <GamesSection
          onGameClick={onGameClick}
          config={config}
          title={t('casinoGames.searchPopup.results.title', [totalGames])}
          games={showPlaceholder ? gamesPlaceholder : gamesResult}
          viewAll={null}
          kind={
            showPlaceholder
              ? ROWS_WITH_GAMES.ALL
              : ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION
          }
          isHideLastGamesColumn={isDesktop}
          classNames={{
            sectionClassName: styles.sectionClassName,
            gamesListClassName: styles.gamesListClassName,
            headerTitleWrapperClassName: styles.headerTitleWrapperClassName,
            gamesListRow: styles.gamesListRow
          }}
          isSearch={true}
          handleClearAll={handleClearAll}
          handleDeleteParam={handleDeleteParam}
          providers={providers}
          categories={categories}
          isSearchModal={isSearchModal}
        />
      </InfiniteLoader>
    </Box>
  );
};
