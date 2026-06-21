import { memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { CASINO_TYPE, useScrollToPrevGamesPosition } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useMatchPaths } from '@namespace/router';
import { NotFoundLabel } from '../../../../components/SearchPopup/common/NotFoundLabel';
import CarouselGamesList from '../CarouselGamesList';
import { GamesList } from '../GamesList';
import { FiltersParams } from './FiltersParams';
import { GamesHeader } from './GamesHeader';
import { GamesListMessage } from './Message';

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
    isScrollToPrevGamesPositionEnabled = false,
    isHideLastGamesColumn = false,
    isPlayGamesSectionView = false,
    isNeedSlider = false,
    isSearch = false,
    horizontalScrollDisabled = false,
    displayedItemsCount,
    page,
    handlePageChange,
    handleClearAll,
    handleDeleteParam,
    providers,
    categories,
    isSearchModal,
    ...rest
  }) => {
    const { t } = useI18n();
    const { games: gamesLink } = useGeneralRoutes();

    const { casinoCategoriesConfig = {} } = useOtherSettings();

    const { casinoCategoriesMessages = {}, showMessageOnLobby = true } =
      casinoCategoriesConfig;

    const {
      sectionClassName = '',
      headerTitleClassName = '',
      headerTitleWrapperClassName = ''
    } = classNames;

    const onGameClick = useCallback(
      (data) => {
        logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
          ...data,
          casinoCategory: categoryName || `All games || ${sectionName}`
        });
      },
      [categoryName, sectionName]
    );

    const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

    useScrollToPrevGamesPosition(
      gamesListId,
      isPaginationEnabled || isScrollToPrevGamesPositionEnabled,
      CASINO_TYPE.CASINO,
      [],
      ['/']
    );

    const GamesListComponent = isNeedSlider ? CarouselGamesList : GamesList;

    const message = casinoCategoriesMessages?.[categoryName]
      ? t(casinoCategoriesMessages[categoryName], '')
      : '';

    const categoryUrl =
      isNeedSlider && gamesLink && sectionName
        ? `${gamesLink}/${sectionName}`
        : '';

    const isCasinoLobby = useMatchPaths([gamesLink]);

    const shouldShowMessage =
      (message && !isCasinoLobby) ||
      (isCasinoLobby && showMessageOnLobby && message);

    const shouldClearFilters = providers?.length > 0 || categories?.length > 0;

    return (
      <Box
        direction="column"
        gap="s"
        className={clsx([styles.container, !isNeedSlider && sectionClassName])}
      >
        {!isNeedSlider && title && (
          <GamesHeader
            categoryName={categoryName}
            title={title}
            viewAll={viewAll}
            classNames={{
              headerTitleClassName,
              headerTitleWrapperClassName: clsx([
                headerTitleWrapperClassName,
                message && styles.headerWithMessage
              ])
            }}
            handleClearAll={shouldClearFilters && handleClearAll}
          />
        )}
        {isSearch && (
          <FiltersParams
            categories={categories}
            providers={providers}
            handleClearAll={handleClearAll}
            handleDeleteParam={handleDeleteParam}
            config={config}
          />
        )}
        {shouldShowMessage && <GamesListMessage message={message} />}
        {isSearchModal && !isFetching && !games.length && (
          <Box justify="center" padding="m 0 0 0">
            <NotFoundLabel />
          </Box>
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
          {...(isPaginationEnabled
            ? {
                page,
                onChangePage: handlePageChange,
                id: gamesListId
              }
            : {})}
          {...(isScrollToPrevGamesPositionEnabled
            ? {
                id: gamesListId
              }
            : {})}
          {...rest}
        />
      </Box>
    );
  }
);
