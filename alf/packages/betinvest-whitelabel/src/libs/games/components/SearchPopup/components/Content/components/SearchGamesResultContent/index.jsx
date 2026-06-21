import { AText, Box } from '@alf/uikit';
import { InfiniteLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { ROWS_WITH_GAMES } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { GamesSection } from '../../../../../GamesSection';

import styles from './index.module.css';

export const SearchGamesResultContent = ({
  gamesResult = [],
  loadGames,
  isLoading,
  config,
  debouncedQuery,
  onToggle
}) => {
  const { t } = useI18n();

  const { isDesktop } = useDeviceStore();

  if (!isLoading && !gamesResult.length && debouncedQuery.length > 2) {
    return (
      <Box justify="center" flex="1" className={styles.emptyState}>
        <AText breed="B" size="xl" color="txt_color_2">
          {t('casinoGames.searchPopup.emptyState.title')}
        </AText>
      </Box>
    );
  }

  return (
    <Box>
      <InfiniteLoader
        onLoadMore={loadGames}
        className={styles.sectionWrapper}
        isLoading={isLoading}
        strobeInterval={1000}
      >
        <GamesSection
          onGameClick={onToggle}
          config={config}
          title={t('casinoGames.searchPopup.results.title')}
          games={gamesResult}
          viewAll={null}
          kind={ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION}
          isHideLastGamesColumn={isDesktop}
          classNames={{
            sectionClassName: styles.sectionClassName,
            gamesListClassName: styles.gamesListClassName,
            headerTitleWrapperClassName: styles.headerTitleWrapperClassName
          }}
        />
      </InfiniteLoader>
    </Box>
  );
};
