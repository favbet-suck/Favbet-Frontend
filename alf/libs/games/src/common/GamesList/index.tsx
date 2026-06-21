import { memo, useContext, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { isNumber, noop } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  DEFAULT_GAME_TAGS,
  GAMES_LIST_PAGE_SIZE,
  ROWS_WITH_GAMES,
  TWO_GAMES_PER_ROW_BREAKPOINT
} from '../../constants';
import { useGetLiveRtpCategory } from '../../store';
import { IBaseGameProps, IGameTagConfig } from '../../types';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { GameWrapperInternal } from '../GameWrapperInternal';
import { WideGameWrapperInternal } from '../WideGameWrapperInternal';
import { IGamesListProps } from './types';
import { useCalcWideGamesAmount } from './useCalcWideGamesAmount';
import { useGamesListAnimation } from './useGamesListAnimation';

import styles from './index.module.css';

const kindMap: Record<string, string> = {
  [ROWS_WITH_GAMES.ONE]: styles.oneRow,
  [ROWS_WITH_GAMES.TWO]: styles.twoRows,
  [ROWS_WITH_GAMES.THREE]: styles.threeRows
};

const GamesList: React.FC<IGamesListProps> = memo(
  ({
    games = [], // standard square game
    instaGames: wideGames = [], // width of two standard games, height is the same
    firstGamePreview = false,
    kind,
    classNames = {},
    config = {},
    onGameClick,
    insertedGridTopComponent = null,
    showInstaGamesView = false,
    isPopularGamesList = false,
    isExternal = false,
    page: propPage,
    onChangePage = noop,
    id,
    pageSize = GAMES_LIST_PAGE_SIZE,
    onShowMoreClick = noop,
    isPlexAllGamesLoaded = false,
    isPlexLoading = false,
    ...rest
  }) => {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { t } = useI18n();
    const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
    const isLoggedIn = useIsLoggedIn();
    const {
      showTags = true,
      casinoType,
      showGameNames,
      showAnimation
    } = config;
    const [page, setPage] = useState(propPage || 1);
    const [settings]: [{ gameTags?: IGameTagConfig[] }] =
      useContext(SiteSettingsContext);
    const { gameTags = [] } = settings;
    const screenSize = useScreenSize(true);
    const isMobileGridView = screenSize <= TWO_GAMES_PER_ROW_BREAKPOINT;
    const liveRtpCategory = useGetLiveRtpCategory();

    useEffect(() => {
      setPage(propPage || 1);
    }, [propPage]);

    const gameTagsConfig = useMemo(
      () =>
        [...DEFAULT_GAME_TAGS, ...gameTags].reduce(
          (acc, i) => ({ ...acc, [i.tagId]: i }),
          {}
        ),
      [gameTags]
    );

    const setListPage = (newPage: number) => {
      setPage(newPage);
      onChangePage(newPage);
    };

    const showMore = () => {
      setListPage(page + 1);
      onShowMoreClick();
    };

    const classNameShort = isNumber(kind)
      ? styles[`rows_${kind}`]
      : kindMap[kind || ''];
    const classNamePreview =
      firstGamePreview &&
      isDesktop &&
      (kind === ROWS_WITH_GAMES.TWO || kind === 2)
        ? styles.firstGamePreview
        : '';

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
      searchGamesList = ''
    } = classNames;

    const isShowMoreButtonVisible =
      (kind === ROWS_WITH_GAMES.ALL && games.length > gamesList.length) ||
      (kind === ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION &&
        !isPlexAllGamesLoaded);

    const baseGameProps: IBaseGameProps = {
      showTags,
      isDesktop,
      casinoType,
      gameTags: gameTagsConfig,
      showGameNames,
      onGameClick
    };

    const { currentAnimatedGameId, shouldGameAnimationLogicBeActive } =
      useGamesListAnimation({ gamesList, showAnimation, sectionRef });

    return (
      <Box
        direction="column"
        {...(shouldGameAnimationLogicBeActive ? { ref: sectionRef } : {})}
        className={clsx([styles.wrapper])}
        data-role="game-list-wrapper"
      >
        <Box data-role="game-list-container">
          <Box
            className={clsx([
              isPopularGamesList ? styles.popularGamesList : styles.gamesList,
              classNamePreview,
              classNameShort,
              gamesListClassName,
              searchGamesList
            ])}
            {...(id ? { id } : {})}
            data-role="game-list"
          >
            {insertedGridTopComponent}
            {wideGamesList.map((game, index) => (
              <WideGameWrapperInternal
                game={game}
                className={clsx([
                  styles.cardItem,
                  styles.wideCardItem,
                  cardItemClassName
                ])}
                index={index}
                isLoggedInUser={isLoggedIn}
                isMobileGridView={isMobileGridView}
                key={
                  game.isPlaceholder
                    ? index
                    : `${game.provider}/${game.gameCode}`
                }
                showAnimation={currentAnimatedGameId === game.gameId}
                {...baseGameProps}
                {...rest}
              />
            ))}
            {gamesList.map((game, index) => {
              if (!isExternal && casinoType) {
                return (
                  <GameWrapperInternal
                    game={game}
                    className={clsx([styles.cardItem, cardItemClassName])}
                    index={index}
                    isLoggedInUser={isLoggedIn}
                    key={
                      game.isPlaceholder
                        ? index
                        : `${game.provider}/${game.gameCode}`
                    }
                    isLaunchOnTap={isPopularGamesList}
                    liveRtpInfo={liveRtpCategory?.data?.[+game.launchGameId]}
                    showAnimation={currentAnimatedGameId === game.gameId}
                    casinoType={casinoType}
                    {...baseGameProps}
                    {...rest}
                  />
                );
              }
              return (
                <GameWrapperExternal
                  game={game}
                  className={clsx([styles.cardItem, cardItemClassName])}
                  index={index}
                  isLoggedInUser={isLoggedIn}
                  key={
                    game.isPlaceholder
                      ? index
                      : `${game.provider}/${game.gameCode}`
                  }
                  isLaunchOnTap={isPopularGamesList}
                  liveRtpInfo={liveRtpCategory?.data?.[+game.launchGameId]}
                  showAnimation={currentAnimatedGameId === game.gameId}
                  {...baseGameProps}
                  {...rest}
                />
              );
            })}
          </Box>
        </Box>
        {isShowMoreButtonVisible && (
          <Box justify="center" data-role="show-more-button-wrapper">
            <Button
              className={styles.showMore}
              intent="secondary"
              actionType="color2"
              size="l"
              onClick={showMore}
              disabled={isPlexLoading}
              processing={isPlexLoading}
              data-role="show-more-button"
            >
              <AText breed="BU" size="m" data-role="show-more-button-text">
                {t('games.show_more')}
              </AText>
            </Button>
          </Box>
        )}
      </Box>
    );
  }
);

export default GamesList;
