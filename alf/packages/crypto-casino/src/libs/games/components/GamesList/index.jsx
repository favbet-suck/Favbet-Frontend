import { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isNumber, noop } from 'lodash-es';
import { Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { ROWS_WITH_GAMES, useGetLiveRtpCategory } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useGetGameTagsConfig } from '../../hooks';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { GameWrapperInternal } from '../GameWrapperInternal';

import styles from './index.module.css';

const kindMap = {
  [ROWS_WITH_GAMES.ONE]: styles.oneRow,
  [ROWS_WITH_GAMES.TWO]: styles.twoRows,
  [ROWS_WITH_GAMES.THREE]: styles.threeRows
};

export const GamesList = memo(
  ({
    games = [],
    kind,
    classNames = {},
    config = {},
    onGameClick,
    // isPopularGamesList = false,
    isExternal = false,
    page: propPage,
    onChangePage = noop,
    isLaunchOnTap = false,
    isHideLastGamesColumn = false,
    isPlayGamesSectionView = false,
    id,
    onShowMoreClick = noop,
    isWithLiveRtpInfo,
    horizontalScrollDisabled = false,
    title,
    link,
    isPlexAllGamesLoaded = false,
    isPlexLoading = false,
    ...rest
  }) => {
    const { t } = useI18n();
    const { isDesktop } = useDeviceStore();
    const isLoggedIn = useIsLoggedIn();
    const { showTags = true, casinoType, showGameNames } = config;
    const [page, setPage] = useState(propPage || 1);
    const liveRtpCategory = useGetLiveRtpCategory();

    useEffect(() => {
      setPage(propPage || 1);
    }, [propPage]);

    const GameWrapperComponent = useMemo(
      () => (isExternal ? GameWrapperExternal : GameWrapperInternal),
      [isExternal]
    );

    const gameTagsConfig = useGetGameTagsConfig();

    const setListPage = (newPage) => {
      setPage(newPage);
      onChangePage(newPage);
    };

    const showMore = () => {
      setListPage(page + 1);
      onShowMoreClick();
    };

    const rowsClassName = isNumber(kind)
      ? styles[`rows_${kind}`]
      : kindMap[kind];
    const isHorizontalScrollEnabled =
      ![
        ROWS_WITH_GAMES.ALL,
        ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
        ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION
      ].includes(kind) &&
      !isDesktop &&
      !horizontalScrollDisabled;

    const isShowMoreButtonVisible =
      kind === ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION &&
      !isPlexAllGamesLoaded;

    const {
      cardItemClassName = '',
      gamesListClassName = '',
      gamesListRow
    } = classNames;

    const baseGameProps = {
      showTags,
      isDesktop,
      casinoType,
      gameTags: gameTagsConfig,
      showGameNames,
      onGameClick,
      isLaunchOnTap
    };

    return (
      <Box
        className={clsx([
          styles.wrapper,
          isHorizontalScrollEnabled && styles.wrapperHorizontalScroll,
          gamesListClassName
        ])}
        direction="column"
        {...(id ? { id } : {})}
      >
        <Box>
          <Box
            className={clsx([
              styles.gamesList,
              rowsClassName,
              gamesListRow,
              isHideLastGamesColumn && styles.gamesListOneColumnLess,
              isPlayGamesSectionView && styles.playGamesSectionView
            ])}
          >
            {games.map((game, index) => {
              return (
                <GameWrapperComponent
                  game={game}
                  key={game.gameId || `placeholder-${index}`}
                  isLoggedInUser={isLoggedIn}
                  className={clsx([styles.gameItem, cardItemClassName])}
                  {...(isWithLiveRtpInfo && {
                    liveRtpInfo: liveRtpCategory?.data?.[game.launchGameId]
                  })}
                  {...baseGameProps}
                  {...rest}
                />
              );
            })}
          </Box>
        </Box>
        {isShowMoreButtonVisible && (
          <Box justify="center" margin="l 0 0 0">
            <Button
              intent="primary"
              actionType="color2"
              size="l"
              onClick={showMore}
              disabled={isPlexLoading}
              processing={isPlexLoading}
            >
              {t('games.show_more')}
            </Button>
          </Box>
        )}
      </Box>
    );
  }
);
