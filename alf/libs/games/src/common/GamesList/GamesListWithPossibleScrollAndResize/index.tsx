import { ForwardedRef, forwardRef, useContext, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { DEFAULT_GAME_TAGS } from '../../../constants';
import { useIsHorizontalScrollDisabled } from '../../../hooks';
import { useGetLiveRtpCategory } from '../../../store';
import { IBaseGameProps, IGameTagConfig } from '../../../types';
import { GameWrapperInternal } from '../../GameWrapperInternal';
import { WideGameWrapperInternal } from '../../WideGameWrapperInternal';
import { useGamesListAnimation } from '../useGamesListAnimation';
import { GamesListWithPossibleScrollAndResizeProps } from './types';
import { useGetPreparedGamesListData } from './useGetPreparedGamesListData';

import styles from './index.module.css';

export const GamesListWithPossibleScrollAndResize = forwardRef(
  (
    {
      games = [], // standard square game
      instaGames = [], // games with possibly unique sizes
      kind,
      classNames = {},
      config,
      onGameClick,
      id,
      casinoType,
      showInstaGamesView,
      firstGamePreview,
      areGamesCardsMinimised,
      areCustomGamesSizes,
      isDesktopHorizontalScroll = false,
      fitColumnsAmountToGamesAmount,
      setIsHorizontalScrollDisabled,
      ...rest
    }: GamesListWithPossibleScrollAndResizeProps,
    gamesListWrapperSectionRef: ForwardedRef<HTMLDivElement>
  ) => {
    const gameListRef = useRef<HTMLDivElement>(null);

    const isLoggedIn = useIsLoggedIn();
    const { isDesktop } = useDeviceStore();
    const { showTags = true, showGameNames, showAnimation } = config ?? {};

    const { preparedGamesList, isMobileGridView, wideGamesList, kindNumber } =
      useGetPreparedGamesListData({
        areCustomGamesSizes,
        games,
        instaGames,
        kind,
        areGamesCardsMinimised,
        showInstaGamesView,
        isDesktopHorizontalScroll
      });

    const { isHorizontalScrollDisabled } = useIsHorizontalScrollDisabled({
      isScrollableContainer: Boolean(
        areGamesCardsMinimised || isDesktopHorizontalScroll
      ),
      preparedList: preparedGamesList,
      setIsHorizontalScrollDisabled,
      wrapperRef: gamesListWrapperSectionRef,
      containerRef: gameListRef
    });

    const classNamePreview =
      firstGamePreview && isDesktop && kindNumber === 2
        ? styles.firstGamePreview
        : '';

    const classNameRows = styles[`rows_${kindNumber}`];

    const [settings]: [{ gameTags?: IGameTagConfig[] }] =
      useContext(SiteSettingsContext);

    const { gameTags = [] } = settings;
    const liveRtpCategory = useGetLiveRtpCategory();

    const gameTagsConfig = useMemo(
      () =>
        [...DEFAULT_GAME_TAGS, ...gameTags].reduce(
          (acc, i) => ({ ...acc, [i.tagId]: i }),
          {}
        ),
      [gameTags]
    );

    const { cardItemClassName = '' } = classNames;

    const baseGameProps: IBaseGameProps = {
      showTags,
      isDesktop,
      casinoType,
      gameTags: gameTagsConfig,
      showGameNames,
      onGameClick,
      isGameCardMinimised: areGamesCardsMinimised
    };

    const isGamesListScrollableHorizontally =
      areGamesCardsMinimised || isDesktopHorizontalScroll;

    const { currentAnimatedGameId, shouldGameAnimationLogicBeActive } =
      useGamesListAnimation({
        gamesList: preparedGamesList,
        showAnimation,
        sectionRef: gamesListWrapperSectionRef
      });

    return (
      <>
        <Box
          direction="column"
          {...(isGamesListScrollableHorizontally ||
          shouldGameAnimationLogicBeActive
            ? { ref: gamesListWrapperSectionRef }
            : {})}
          className={clsx([
            styles.wrapper,
            isGamesListScrollableHorizontally &&
              styles.scrollableWrapperGamesCards,
            isGamesListScrollableHorizontally &&
              fitColumnsAmountToGamesAmount &&
              styles.fitColumnsAmountToGamesAmount,
            isHorizontalScrollDisabled && styles.notScrollableHorizontally
          ])}
          data-role="game-list-wrapper"
        >
          <Box data-role="game-list-container">
            <Box
              className={clsx([
                styles.lobbyGamesList,
                areCustomGamesSizes && styles.verticalLayout,
                classNameRows,
                classNamePreview
              ])}
              {...(id ? { id } : {})}
              data-role="game-list"
              ref={gameListRef}
            >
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
              {preparedGamesList.map((game, index) => (
                <GameWrapperInternal
                  game={game}
                  className={clsx([
                    styles.standardGameSizeCard,
                    cardItemClassName,
                    game.gameSizeType === 'wide' && styles.wideGameSizeCard,
                    game.gameSizeType === 'large' && styles.bigGameSizeCard,
                    game.gameSizeType === 'vertical' &&
                      styles.verticalGameSizeCard
                  ])}
                  index={index}
                  isLoggedInUser={isLoggedIn}
                  key={
                    game.isPlaceholder
                      ? index
                      : `${game.provider}/${game.gameCode}`
                  }
                  liveRtpInfo={liveRtpCategory?.data?.[+game.launchGameId]}
                  showAnimation={currentAnimatedGameId === game.gameId}
                  casinoType={casinoType}
                  {...baseGameProps}
                  {...rest}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </>
    );
  }
);
