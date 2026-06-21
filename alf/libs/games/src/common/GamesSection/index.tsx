import React, { memo, useCallback, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import {
  DEFAULT_ROWS_DESKTOP_TABLET,
  DEFAULT_ROWS_MOBILE,
  ROWS_WITH_GAMES
} from '../../constants';
import {
  useScrollToPrevGamesPosition,
  useSectionDesktopHorizontalScroll
} from '../../hooks';
import { OnGameClick } from '../../types';
import GamesList from '../GamesList';
import { GamesListWithPossibleScrollAndResize } from '../GamesList/GamesListWithPossibleScrollAndResize';
import GamesSectionHeader from '../GamesSectionHeader';
import { GamesSectionProps } from './types';

import styles from './index.module.css';

const getDefaultRowsKindByDevice = (
  isMobile: boolean,
  isFetching?: boolean
) => {
  if (isFetching) {
    return ROWS_WITH_GAMES.ALL;
  }

  return isMobile ? DEFAULT_ROWS_MOBILE : DEFAULT_ROWS_DESKTOP_TABLET;
};

const GamesSection: React.FC<GamesSectionProps> = memo(
  ({
    games = [],
    title = '',
    viewAll = '',
    firstGamePreview = false,
    kind,
    classNames = {},
    categoryName = '',
    config,
    sectionName,
    isFetching,
    total,
    isPaginationEnabled = false,
    onViewAllClick,
    page,
    handlePageChange,
    areGamesCardsMinimised,
    areCustomGamesSizes,
    isDesktopHorizontalScroll = false,
    fitColumnsAmountToGamesAmount,
    ...rest
  }) => {
    const [isHorizontalScrollDisabled, setIsHorizontalScrollDisabled] =
      useState(false);
    const { isMobile } = useDeviceStore();

    const { sectionRef: gamesListWrapperSectionRef, ...sliderButtonsProps } =
      // 192px is 1 cell width + 8px total margin of each cell; want to scroll 2 cells per click, so 200*2=400px
      useSectionDesktopHorizontalScroll({
        scrollAmountPx: 400,
        isLogicOn: isDesktopHorizontalScroll
      });

    const { casinoType, showInstaGamesView } = config ?? {};

    const kindByDevice = getDefaultRowsKindByDevice(isMobile, isFetching);
    const {
      sectionClassName = '',
      gamesHeaderClassName,
      searchGameSectionTitle = '',
      searchGameSectionTitleWrapper = '',
      ...restClasses
    } = classNames;

    const onGameClick: OnGameClick = useCallback(
      (data) => {
        logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
          ...data,
          casinoCategory: categoryName || `All games || ${sectionName}`
        });
      },
      [categoryName, sectionName]
    );

    const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

    useScrollToPrevGamesPosition(gamesListId, isPaginationEnabled, casinoType);

    const commonPropsBase = {
      config,
      games,
      kind: kind || kindByDevice,
      classNames: restClasses,
      onGameClick,
      sectionName,
      categoryName,
      firstGamePreview,
      showInstaGamesView,
      ...rest
    };

    const isFancyGamesList =
      areGamesCardsMinimised ||
      areCustomGamesSizes ||
      isDesktopHorizontalScroll;

    const isHeaderWithSliderButtons =
      isDesktopHorizontalScroll && !isHorizontalScrollDisabled;

    return (
      <Box
        direction="column"
        className={clsx([
          styles.container,
          sectionClassName,
          areGamesCardsMinimised && styles.containerMobileGameCardsMinimised
        ])}
        data-role={`categoryContainer_${categoryName}`}
      >
        {title && (
          <GamesSectionHeader
            title={title}
            viewAll={viewAll}
            totalGamesAmount={total}
            onViewAllClick={onViewAllClick}
            className={gamesHeaderClassName}
            classNames={{
              searchGameSectionTitle,
              searchGameSectionTitleWrapper
            }}
            withSliderArrow={isHeaderWithSliderButtons}
            {...sliderButtonsProps}
          />
        )}
        {isFancyGamesList ? (
          <GamesListWithPossibleScrollAndResize
            key={gamesListId}
            {...commonPropsBase}
            casinoType={config?.casinoType}
            areGamesCardsMinimised={areGamesCardsMinimised}
            areCustomGamesSizes={areCustomGamesSizes}
            isDesktopHorizontalScroll={isDesktopHorizontalScroll}
            fitColumnsAmountToGamesAmount={fitColumnsAmountToGamesAmount}
            setIsHorizontalScrollDisabled={setIsHorizontalScrollDisabled}
            ref={gamesListWrapperSectionRef}
          />
        ) : (
          <GamesList
            key={gamesListId}
            {...commonPropsBase}
            {...(isPaginationEnabled
              ? {
                  page,
                  onChangePage: handlePageChange,
                  id: gamesListId
                }
              : {})}
          />
        )}
      </Box>
    );
  }
);

export default GamesSection;
