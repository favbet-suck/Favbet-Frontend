import React, { memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { OnGameClick } from '../../types';
import { GamesListCarousel } from '../GamesListCarousel';
import GamesHeader from '../GamesSectionHeader';
import { GamesSectionCarouselProps } from './types';
import GamesSection from '.';

import styles from './index.module.css';

export const GamesSectionCarousel: React.FC<GamesSectionCarouselProps> = memo(
  (props) => {
    const {
      games = [],
      title = '',
      viewAll = '',
      classNames = {},
      categoryName = '',
      config,
      sectionName,
      isFetching,
      isDesktopHorizontalScroll,
      areGamesCardsMinimised,
      ...rest
    } = props;

    const { isDesktop } = useDeviceStore();

    const { casinoType } = config ?? {};
    const {
      sectionClassName = '',
      gamesHeaderClassName,
      ...restClassNames
    } = classNames;

    const onGameClick: OnGameClick = useCallback(
      (data) => {
        logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
          ...data,
          casinoCategory: categoryName || sectionName
        });
      },
      [categoryName, sectionName]
    );

    const onViewAllClick = useCallback(() => {
      logAction(LOG_ACTIONS.CASINO_VIEW_ALL, {
        casinoType,
        sectionName: categoryName || sectionName
      });
    }, [casinoType, categoryName, sectionName]);

    if (isDesktop && isDesktopHorizontalScroll) {
      return (
        <GamesSection
          {...props}
          isDesktopHorizontalScroll={isDesktopHorizontalScroll}
          kind={1}
          fitColumnsAmountToGamesAmount={true}
        />
      );
    }

    return (
      <Box
        direction="column"
        className={clsx(
          [
            styles.container,
            areGamesCardsMinimised && styles.containerMobileGameCardsMinimised
          ],
          sectionClassName
        )}
        data-role={`categoryContainer_${sectionName}`}
      >
        {title && (
          <GamesHeader
            title={title}
            viewAll={viewAll}
            onViewAllClick={onViewAllClick}
            className={gamesHeaderClassName}
          />
        )}
        <GamesListCarousel
          config={config}
          games={games}
          className={styles.gamesListCarouselWrapper}
          classNames={{
            ...restClassNames,
            gameListCarouselSlider: styles.gameListCarouselSlider
          }}
          onGameClick={onGameClick}
          isFetching={isFetching}
          sectionName={sectionName}
          categoryName={categoryName}
          isGameCardMinimised={areGamesCardsMinimised}
          {...rest}
        />
      </Box>
    );
  }
);
