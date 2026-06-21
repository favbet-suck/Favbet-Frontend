import React, { memo, useContext, useMemo } from 'react';
import clsx from 'clsx';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { DEFAULT_GAME_TAGS } from '../../constants';
import { useGetLiveRtpCategory } from '../../store';
import { IBaseGameProps, IGameTagConfig } from '../../types';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { GameWrapperInternal } from '../GameWrapperInternal';
import { GamesListCarouselWrapper } from './GamesListCarouselWrapper';
import { IGamesListCarouselProps } from './types';

import styles from './index.module.css';

export const GamesListCarousel: React.FC<IGamesListCarouselProps> = memo(
  ({
    games = [],
    classNames = {},
    className,
    config,
    onGameClick,
    isExternal = false,
    isFetching,
    isGameCardMinimised,
    ...rest
  }) => {
    const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
    const { showTags = true, casinoType, showGameNames } = config ?? {};
    const [settings]: [{ gameTags?: IGameTagConfig[] }] =
      useContext(SiteSettingsContext);
    const { gameTags = [] } = settings;
    const isLoggedIn = useIsLoggedIn();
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

    const gamesSlides = useMemo(
      () =>
        games.map((game, index) => {
          const baseGameProps: IBaseGameProps = {
            showTags,
            isDesktop,
            casinoType,
            gameTags: gameTagsConfig,
            showGameNames,
            onGameClick,
            isGameCardMinimised
          };
          if (!isExternal && casinoType) {
            return (
              <GameWrapperInternal
                game={game}
                className={clsx([
                  isDesktop && styles.cardItem,
                  cardItemClassName,
                  !isDesktop &&
                    (isGameCardMinimised
                      ? styles.mobileCardItemMinimised
                      : styles.mobileCardItem)
                ])}
                index={index}
                isLoggedInUser={isLoggedIn}
                casinoType={casinoType}
                key={
                  game.isPlaceholder
                    ? index
                    : `${game.provider}/${game.gameCode}`
                }
                liveRtpInfo={liveRtpCategory?.data?.[+game.launchGameId]}
                {...baseGameProps}
                {...rest}
              />
            );
          }
          return (
            <GameWrapperExternal
              game={game}
              className={clsx([
                isDesktop && styles.cardItem,
                cardItemClassName,
                !isDesktop &&
                  (isGameCardMinimised
                    ? styles.mobileCardItemMinimised
                    : styles.mobileCardItem)
              ])}
              index={index}
              isLoggedInUser={isLoggedIn}
              key={
                game.isPlaceholder ? index : `${game.provider}/${game.gameCode}`
              }
              liveRtpInfo={liveRtpCategory?.data?.[+game.launchGameId]}
              {...baseGameProps}
              {...rest}
            />
          );
        }),
      [
        games,
        showTags,
        isDesktop,
        casinoType,
        gameTagsConfig,
        showGameNames,
        onGameClick,
        isGameCardMinimised,
        isExternal,
        cardItemClassName,
        isLoggedIn,
        liveRtpCategory?.data,
        rest
      ]
    );

    return (
      <GamesListCarouselWrapper
        className={className}
        classNames={classNames}
        dataRolePrefix="games"
        isFetching={isFetching}
        slidesPerView={2}
        breakpoints={{
          0: { slidesPerView: 2 },
          492: { slidesPerView: 3 },
          724: { slidesPerView: 4 },
          899: { slidesPerView: 5 },
          1126: { slidesPerView: 6 },
          1385: { slidesPerView: 7 },
          1752: { slidesPerView: 8 }
        }}
      >
        {gamesSlides}
      </GamesListCarouselWrapper>
    );
  }
);
