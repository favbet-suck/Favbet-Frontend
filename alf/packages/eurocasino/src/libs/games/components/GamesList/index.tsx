import { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isNumber, noop, toString } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import { useGetLiveRtpCategory } from '@namespace/games';
import { ROWS_WITH_GAMES } from '@namespace/games/src/constants';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { TWO_GAMES_PER_ROW_BREAKPOINT } from '../../constants';
import { useGetGameTagsConfig } from '../../hooks';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { GameWrapperInternal } from '../GameWrapperInternal';
import { WideGameWrapperInternal } from '../WideGameWrapperInternal';
import { IGamesListProps } from './types';
import { useCalcWideGamesAmount } from './useCalcWideGamesAmount';

import styles from './index.module.css';

const kindMap: Record<string, string> = {
  [ROWS_WITH_GAMES.ONE]: styles.oneRow,
  [ROWS_WITH_GAMES.TWO]: styles.twoRows,
  [ROWS_WITH_GAMES.THREE]: styles.threeRows
};

export const GamesList: React.FC<IGamesListProps> = memo(
  ({
    games = [],
    wideGames = [],
    kind,
    classNames = {},
    config = {},
    onGameClick,
    showInstaGamesView = false,
    // isPopularGamesList = false,
    isExternal = false,
    page: propPage,
    onChangePage = noop,
    isLaunchOnTap = false,
    isHideLastGamesColumn = false,
    isPlayGamesSectionView = false,
    id,
    pageSize = 36,
    onShowMoreClick = noop,
    isWithLiveRtpInfo,
    isPlexAllGamesLoaded = false,
    isPlexLoading = false,
    insertedGridTopComponent = null,
    isShowJackpotTicker = false,
    isHorizontalScrollDisabled = false,
    ...rest
  }) => {
    const { t } = useI18n();
    const { isDesktop } = useDeviceStore();
    const isLoggedInUser = useIsLoggedIn();
    const { showTags = true, casinoType, showGameNames } = config;
    const [page, setPage] = useState(propPage || 1);
    const screenSize = useScreenSize(true);
    const isMobileGridView = screenSize <= TWO_GAMES_PER_ROW_BREAKPOINT;
    const liveRtpCategory = useGetLiveRtpCategory();

    useEffect(() => {
      setPage(propPage || 1);
    }, [propPage]);

    const GameWrapperComponent = useMemo(
      () => (isExternal ? GameWrapperExternal : GameWrapperInternal),
      [isExternal]
    );

    const gameTagsConfig = useGetGameTagsConfig();

    const setListPage = (newPage: number) => {
      setPage(newPage);
      onChangePage(newPage);
    };

    const showMore = () => {
      setListPage(page + 1);
      onShowMoreClick();
    };

    const rowsClassName = isNumber(kind)
      ? styles[`rows_${kind}` as keyof typeof styles]
      : kindMap[kind || ''];

    const noHorizontalScrollKinds: string[] = [
      ROWS_WITH_GAMES.ALL,
      ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION,
      ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION
    ];

    const isHorizontalScrollEnabled =
      !noHorizontalScrollKinds.includes(toString(kind)) && !isDesktop;

    const gamesList =
      kind === ROWS_WITH_GAMES.ALL ? games.slice(0, page * pageSize) : games;

    const wideGamesAmount = useCalcWideGamesAmount(
      wideGames?.length,
      gamesList?.length
    );
    const wideGamesList = showInstaGamesView
      ? wideGames.slice(0, page * wideGamesAmount)
      : [];
    const {
      cardItemClassName = '',
      gamesListClassName = '',
      rowsClassName: customRowsClassName = ''
    } = classNames;

    const isShowMoreButtonVisible =
      (kind === ROWS_WITH_GAMES.ALL && games.length > gamesList.length) ||
      (kind === ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION &&
        !isPlexAllGamesLoaded);

    const baseGameProps = {
      showTags,
      isDesktop,
      casinoType,
      gameTags: gameTagsConfig,
      showGameNames,
      onGameClick,
      isLaunchOnTap,
      isShowJackpotTicker
    };

    return (
      <Box
        className={clsx([
          styles.wrapper,
          isHorizontalScrollEnabled &&
            !isHorizontalScrollDisabled &&
            styles.wrapperHorizontalScroll,
          gamesListClassName
        ])}
        direction="column"
        {...(id ? { id } : {})}
      >
        {insertedGridTopComponent}
        <Box>
          <Box
            className={clsx([
              styles.gamesList,
              rowsClassName,
              customRowsClassName,
              isHideLastGamesColumn && styles.gamesListOneColumnLess,
              isPlayGamesSectionView && styles.playGamesSectionView
            ])}
          >
            {wideGamesList.map((game, index) => (
              <WideGameWrapperInternal
                game={game}
                className={clsx([
                  styles.gameItem,
                  styles.game2x1,
                  styles.wideCardItem,
                  cardItemClassName
                ])}
                index={index}
                isLoggedInUser={isLoggedInUser}
                isMobileGridView={isMobileGridView}
                key={
                  game.isPlaceholder
                    ? index
                    : `${game.provider}/${game.gameCode}`
                }
                {...baseGameProps}
                {...rest}
              />
            ))}
            {gamesList.map((game, index) => {
              return (
                <GameWrapperComponent
                  game={game}
                  key={game.gameId || `placeholder-${index}`}
                  isLoggedInUser={isLoggedInUser}
                  index={index}
                  className={clsx([styles.gameItem, cardItemClassName])}
                  {...(isWithLiveRtpInfo && {
                    liveRtpInfo: liveRtpCategory?.data?.[+game.launchGameId]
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
              intent="tertiary"
              actionType="color1"
              size="xl"
              onClick={showMore}
              disabled={isPlexLoading}
              processing={isPlexLoading}
            >
              <AText breed="BU" size="s">
                {t('games.show_more')}
              </AText>
            </Button>
          </Box>
        )}
      </Box>
    );
  }
);
