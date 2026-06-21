import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  gamesPlaceholder,
  IS_USE_PLEX_API,
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  ROWS_WITH_GAMES,
  useExcludedActiveBonusGamesList
} from '@namespace/games';
import {
  IGamesConfig,
  IGameWithPlaceholder,
  OnGameClick
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { GamesSection } from '../../GamesSection';
import { InfiniteLoader } from '../../InfiniteLoader';

import styles from './index.module.css';

export const PlexInfiniteLoaderWrapper = ({
  loadGames,
  isLoading,
  children
}: {
  loadGames: () => void;
  isLoading: boolean;
  children: React.ReactNode;
}) => {
  return IS_USE_PLEX_API ? (
    <InfiniteLoader
      onLoadMore={loadGames}
      className={styles.sectionWrapper}
      isLoading={isLoading}
      strobeInterval={1000}
    >
      {children}
    </InfiniteLoader>
  ) : (
    <>{children}</>
  );
};

export const SearchGamesResultContent = ({
  gamesResult = [],
  loadGames,
  isLoading,
  config,
  debouncedQuery,
  onGameClick,
  classNames
}: {
  gamesResult?: IGameWithPlaceholder[];
  loadGames: () => void;
  isLoading: boolean;
  config: IGamesConfig;
  debouncedQuery: string;
  onGameClick: OnGameClick;
  classNames?: {
    sectionClassName?: string;
    gamesListClassName?: string;
    rowsClassName?: string;
  };
}) => {
  const { t } = useI18n();
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
  const { isDesktop } = useDeviceStore();

  const games = useMemo(
    () =>
      isLoading
        ? [...(gamesResult || []), ...gamesPlaceholder]
        : gamesResult || [],
    [gamesResult, isLoading]
  );

  if (
    !isLoading &&
    !gamesResult.length &&
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH
  ) {
    return (
      <Box justify="center" flex="1" bottom={isDesktop ? 'xl' : 'lg'}>
        <Box direction="column" align="center">
          <AText breed="B" size="xl" color="txt_color_2">
            {t('casinoGames.searchPopup.emptyState.title')}
          </AText>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <PlexInfiniteLoaderWrapper loadGames={loadGames} isLoading={isLoading}>
        <GamesSection
          config={config}
          games={games}
          excludedBonusGamesList={excludedBonusGamesList}
          kind={
            isLoading && !gamesResult?.length
              ? ROWS_WITH_GAMES.ALL
              : ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION
          }
          isHideLastGamesColumn={isDesktop}
          onGameClickWithAnalytics={onGameClick}
          isPlexLoading={isLoading}
          classNames={classNames}
        />
      </PlexInfiniteLoaderWrapper>
    </Box>
  );
};
