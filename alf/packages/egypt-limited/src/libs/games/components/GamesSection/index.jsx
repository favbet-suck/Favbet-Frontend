import { memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { CASINO_TYPE, useScrollToPrevGamesPosition } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useGetIsMainLobby } from '../../hooks';
import CarouselGamesList from '../CarouselGamesList';
import { GamesList } from '../GamesList';
import { GamesHeader } from './GamesHeader';

import styles from './index.module.css';

const DEFAULT_ROWS_AMOUNT = 2;

export const GamesSection = memo(
  ({
    games = [],
    title = '',
    viewAll = '',
    firstGamePreview = false,
    kind,
    classNames = {},
    place,
    categoryName = '',
    config = {},
    sectionName,
    isFetching,
    isPaginationEnabled = false,
    isHideLastGamesColumn = false,
    isPlayGamesSectionView = false,
    isNeedSlider = false,
    horizontalScrollDisabled = false,
    displayedItemsCount,
    page,
    handlePageChange,
    isSearchPopup = false,
    ...rest
  }) => {
    const { t } = useI18n();
    const { games: gamesLink } = useGeneralRoutes();
    const {
      sectionClassName = '',
      headerTitleClassName = '',
      headerTitleWrapperClassName = ''
    } = classNames;

    const isMainLobby = useGetIsMainLobby();

    const onGameClick = useCallback(
      (data) => {
        logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
          ...data,
          casinoCategory: categoryName || `All games || ${sectionName}`
        });
      },
      [categoryName, sectionName, isSearchPopup]
    );

    const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

    useScrollToPrevGamesPosition(
      gamesListId,
      isPaginationEnabled,
      CASINO_TYPE.CASINO
    );

    const GamesListComponent = isNeedSlider ? CarouselGamesList : GamesList;

    const categoryUrl =
      isNeedSlider && gamesLink && sectionName
        ? `${gamesLink}/${sectionName}`
        : '';

    return (
      <Box
        direction="column"
        gap="s"
        className={clsx([styles.container, !isNeedSlider && sectionClassName])}
      >
        {!isNeedSlider && title && (
          <GamesHeader
            categoryName={categoryName}
            title={t(title)}
            viewAll={viewAll}
            classNames={{ headerTitleClassName, headerTitleWrapperClassName }}
          />
        )}
        <GamesListComponent
          title={t(title)}
          config={config}
          games={games}
          link={categoryUrl}
          firstGamePreview={firstGamePreview}
          kind={kind || DEFAULT_ROWS_AMOUNT}
          classNames={classNames}
          onGameClick={onGameClick}
          key={gamesListId}
          isHideLastGamesColumn={isHideLastGamesColumn}
          isPlayGamesSectionView={isPlayGamesSectionView}
          horizontalScrollDisabled={horizontalScrollDisabled}
          displayedItemsCount={displayedItemsCount}
          {...(isNeedSlider ? { showLinkButton: isMainLobby } : {})}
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
