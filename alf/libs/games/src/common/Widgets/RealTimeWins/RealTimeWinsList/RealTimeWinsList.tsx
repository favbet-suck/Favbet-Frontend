import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { REAL_TIME_WINS_CAROUSEL_ID } from '../../../../constants';
import { useGetGameURL, useNavigateToGameLaunch } from '../../../../hooks';
import { useGamesData, useGamesLaunchIdToGameId } from '../../../../store';
import { DEFAULT_SLIDER_INTERVAL, SLIDER_ITEMS_LENGTH } from '../constants';
import type { RealTimeWinItem, RealTimeWinsListProps } from '../types';
import { getRealTimeWinCardWidth } from './helpers';
import { useGetLoadRealTimeWins } from './useGetLoadRealTimeWins';

import styles from './index.module.css';

export const RealTimeWinsList = memo(
  ({
    casinoType,
    delay: widgetSlideDelay,
    headerComponent: HeaderComponent,
    itemComponent: ItemComponent,
    classNames = {},
    sliderItemsLength = SLIDER_ITEMS_LENGTH
  }: RealTimeWinsListProps) => {
    const { t } = useI18n();
    const launchIdToGameId = useGamesLaunchIdToGameId();
    const gamesList = useGamesData();
    const getGameURL = useGetGameURL();
    const navigateToGameLaunch = useNavigateToGameLaunch();
    const { userInfoLoaded } = useUserInfoLoaded();

    const getRealtimeWinGame = useGetLoadRealTimeWins({
      casinoType,
      sliderItemsLength
    });

    const cardsAmountInOneRotationCycle = Math.ceil(sliderItemsLength / 2);

    // rotationInterval = time during which a card will move by its width+gap
    // so, if rotation interval is 3000ms - card will be moved in a carousel by its width+gap during 3000ms
    const rotationInterval =
      (widgetSlideDelay || DEFAULT_SLIDER_INTERVAL) * 1000;
    const { realTimeWinsTitleWrapper = '' } = classNames;

    const [carouselCurrentItems, setCarouselCurrentItems] = useState<
      RealTimeWinItem[]
    >([]);

    const nextRealTimeWinsItemsRef = useRef<RealTimeWinItem[]>([]);
    const carouselRef = useRef<HTMLDivElement>(null);

    const rotationCycleDurationMs =
      rotationInterval * cardsAmountInOneRotationCycle;

    useEffect(() => {
      if (userInfoLoaded) {
        getRealtimeWinGame(setCarouselCurrentItems);

        const successCallback = (preparedWins: RealTimeWinItem[]) => {
          nextRealTimeWinsItemsRef.current = [
            ...nextRealTimeWinsItemsRef.current,
            ...preparedWins
          ];
        };
        // for getting second pack of real-time-wins after half the rotation period
        const timeoutId = setTimeout(
          () => getRealtimeWinGame(successCallback),
          rotationCycleDurationMs / 2
        );
        // at the start of each period next pack of real-time-wins will be requested (1 pack - 2 rotation cycles)
        // so we are sure that we always have win-items for future
        const intervalId = setInterval(
          () => getRealtimeWinGame(successCallback),
          rotationCycleDurationMs * 2
        );
        return () => {
          clearTimeout(timeoutId);
          clearInterval(intervalId);
        };
      }
      return undefined;
    }, [userInfoLoaded]);

    // useLayoutEffect to be sure that carouselItems are in DOM
    useLayoutEffect(() => {
      if (carouselCurrentItems.length) {
        let animationFrameId: number | undefined;
        let startTime: number | undefined;

        const itemWidth = getRealTimeWinCardWidth(); // width of a real-time-win card (including right gap)

        const updateCarousel: FrameRequestCallback = (timestamp) => {
          const runAnimation = () => {
            if (startTime) {
              setCarouselCurrentItems((prev) => [
                ...prev.slice(cardsAmountInOneRotationCycle),
                ...nextRealTimeWinsItemsRef.current.slice(
                  0,
                  cardsAmountInOneRotationCycle
                )
              ]);
              // remove real-wins items from ref, which were added to a carouselCurrentItemsState
              nextRealTimeWinsItemsRef.current =
                nextRealTimeWinsItemsRef.current.slice(
                  cardsAmountInOneRotationCycle
                );
            }

            if (carouselRef.current) {
              // Reset position immediately without transition
              carouselRef.current.style.transition = 'none';
              carouselRef.current.style.transform = `translateX(0px)`;

              // Force reflow to apply the reset before adding transition back
              // eslint-disable-next-line @typescript-eslint/no-unused-expressions
              carouselRef.current.offsetWidth;
              // Apply transition again for smooth movement
              carouselRef.current.style.transition = `transform ${rotationCycleDurationMs}ms linear`;
              carouselRef.current.style.transform = `translateX(-${cardsAmountInOneRotationCycle * itemWidth}px)`;
            }

            startTime = timestamp;
          };

          // initial animation run
          if (!startTime) {
            runAnimation();
          }
          const elapsedTime = timestamp - (startTime || 0);

          // re-run animation if previous is finished
          if (elapsedTime >= rotationCycleDurationMs) {
            runAnimation();
          }
          animationFrameId = requestAnimationFrame(updateCarousel);
        };
        const timeoutId = setTimeout(() => {
          animationFrameId = requestAnimationFrame(updateCarousel);
        }, 0);

        return () => {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
          }
          clearTimeout(timeoutId);
        };
      }
      return undefined;
    }, [carouselCurrentItems.length]);

    if (!carouselCurrentItems.length) {
      return null;
    }

    return (
      <>
        {HeaderComponent && (
          <HeaderComponent
            title={t('web.games.widget.wins')}
            classNames={{
              headerTitleWrapperClassName: styles.headerTitleWrapperClassName,
              realTimeWinsTitleWrapper
            }}
          />
        )}
        <Box
          id={REAL_TIME_WINS_CAROUSEL_ID}
          className={styles.carouselContainer}
          data-role="real-time-wins-carousel-wrapper"
        >
          <Box
            className={styles.carouselContent}
            ref={carouselRef}
            data-role="real-time-wins-carousel-container"
          >
            {carouselCurrentItems.map((item) => {
              const { key, ...itemProps } = item;
              if (!ItemComponent || !item.internalGameId) {
                return null;
              }
              return (
                <ItemComponent
                  key={key}
                  {...itemProps}
                  rotationInterval={rotationInterval}
                  game={gamesList[launchIdToGameId[item.internalGameId]]}
                  casinoType={casinoType}
                  getGameURL={getGameURL}
                  navigateToGameLaunch={navigateToGameLaunch}
                />
              );
            })}
          </Box>
        </Box>
      </>
    );
  }
);
