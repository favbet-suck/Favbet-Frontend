import { memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  // useCasinoGamesSectionPagination,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import { OnGameClick } from '@namespace/games/src/types';
import { GamesList } from '../GamesList';
import { GamesHeader } from './GamesHeader';
import { GamesSectionProps } from './types';

import styles from './index.module.css';

const DEFAULT_ROWS_AMOUNT = 2;

export const GamesSection = memo(
  ({
    games = [],
    wideGames = [],
    title = '',
    viewAll = '',
    firstGamePreview = false,
    kind,
    classNames = {},
    categoryName = '',
    config,
    sectionName,
    isPaginationEnabled = false,
    logo,
    isHideLastGamesColumn = false,
    isPlayGamesSectionView = false,
    page,
    handlePageChange,
    total,
    onGameClickWithAnalytics,
    isHorizontalScrollDisabled,
    ...rest
  }: GamesSectionProps) => {
    const { showInstaGamesView, casinoType } = config ?? {};
    const {
      sectionClassName = '',
      headerTitleClassName,
      ...restClasses
    } = classNames;

    const onGameClick: OnGameClick = useCallback(
      (data) => {
        if (onGameClickWithAnalytics) {
          onGameClickWithAnalytics(data);

          return;
        }

        logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
          ...data,
          casinoCategory: categoryName || `All games || ${sectionName}`
        });
      },
      [categoryName, sectionName, onGameClickWithAnalytics]
    );

    const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

    useScrollToPrevGamesPosition(gamesListId, isPaginationEnabled, casinoType);

    // FYI: moved on upper lvl for plex integration
    // const { page, handlePageChange } = useCasinoGamesSectionPagination(
    //   isPaginationEnabled
    // );

    return (
      <Box
        direction="column"
        className={clsx([styles.container, sectionClassName])}
      >
        {title && (
          <GamesHeader
            title={title}
            viewAll={viewAll}
            logo={logo}
            // onViewAllClick={onViewAllClick}
            classNames={{ headerTitleClassName }}
            total={total}
          />
        )}
        <GamesList
          config={config}
          games={games}
          wideGames={wideGames}
          firstGamePreview={firstGamePreview}
          kind={kind || DEFAULT_ROWS_AMOUNT}
          classNames={restClasses}
          onGameClick={onGameClick}
          showInstaGamesView={showInstaGamesView}
          key={gamesListId}
          isHideLastGamesColumn={isHideLastGamesColumn}
          isPlayGamesSectionView={isPlayGamesSectionView}
          isShowJackpotTicker={true}
          isHorizontalScrollDisabled={isHorizontalScrollDisabled}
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
  }
);
