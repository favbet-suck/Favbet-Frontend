import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { REAL_TIME_WINS_CAROUSEL_ID } from '../../../../constants';
import { useGetGameURL, useNavigateToGameLaunch } from '../../../../hooks';
import { useGamesData, useGamesLaunchIdToGameId } from '../../../../store';
import { DEFAULT_SLIDER_INTERVAL, SLIDER_ITEMS_LENGTH } from '../constants';
import { RealTimeWinItem, RealTimeWinsListProps } from '../types';
import { getRealTimeWinCardWidth } from './helpers';
import { useGetLoadRealTimeWins } from './useGetLoadRealTimeWins';

import styles from './index.module.css';

const STEP_TRANSITION_MS = 300;

const noop = () => {};
export const RealTimeWinsListNonRotational = memo(
  ({
    casinoType,
    delay: widgetSlideDelay,
    headerComponent: HeaderComponent,
    itemComponent: ItemComponent,
    classNames = {},
    sliderItemsLength = SLIDER_ITEMS_LENGTH,
    turnWidgetOff = noop,
    logo = ''
  }: RealTimeWinsListProps & { turnWidgetOff?: () => void }) => {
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
    // number of items we reveal per step – exactly one to look like a new game appeared
    const cardsAmountPerStep = 1;

    // rotationInterval = delay between quick left-to-right steps
    const rotationInterval =
      (widgetSlideDelay || DEFAULT_SLIDER_INTERVAL) * 1000;

    const { realTimeWinsTitleWrapper = '' } = classNames;

    const [carouselCurrentItems, setCarouselCurrentItems] = useState<
      RealTimeWinItem[]
    >([]);

    const nextRealTimeWinsItemsRef = useRef<RealTimeWinItem[]>([]);
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (userInfoLoaded) {
        const initialSuccessCallback = (preparedWins: RealTimeWinItem[]) => {
          const initialItemsRequiredAmount = Math.floor(sliderItemsLength / 2);

          if (preparedWins.length < initialItemsRequiredAmount) {
            turnWidgetOff();
            return;
          }
          const initialCarouselCurrentItems = preparedWins.slice(
            0,
            initialItemsRequiredAmount
          );
          const initialNextRealTimeWinsItems = preparedWins.slice(
            initialItemsRequiredAmount
          );
          setCarouselCurrentItems(initialCarouselCurrentItems);
          nextRealTimeWinsItemsRef.current = initialNextRealTimeWinsItems;
        };
        getRealtimeWinGame(initialSuccessCallback);
      }
    }, [userInfoLoaded]);

    useLayoutEffect(() => {
      if (!carouselCurrentItems.length) {
        return undefined;
      }

      let stepTimeoutId = null;
      const itemWidth = getRealTimeWinCardWidth();

      const runStep = () => {
        // if we have less than 5 items, we need to request more, so we keep a buffer full
        if (nextRealTimeWinsItemsRef.current.length < 5) {
          const successCallback = (preparedWins: RealTimeWinItem[]) => {
            nextRealTimeWinsItemsRef.current = [
              ...nextRealTimeWinsItemsRef.current,
              ...preparedWins
            ];
            if (!preparedWins.length) {
              turnWidgetOff();
            }
          };
          getRealtimeWinGame(successCallback);
        }
        if (!nextRealTimeWinsItemsRef.current.length) {
          return;
        }

        const incomingItems = nextRealTimeWinsItemsRef.current.slice(
          0,
          cardsAmountPerStep
        );
        // remove those items from buffer
        nextRealTimeWinsItemsRef.current =
          nextRealTimeWinsItemsRef.current.slice(cardsAmountPerStep);

        // 1) insert new items at the beginning, keep length stable
        setCarouselCurrentItems((prev) =>
          [...incomingItems, ...prev].slice(0, sliderItemsLength)
        );

        // 2) immediately shift container left without transition, so new item is hidden
        if (carouselRef.current) {
          carouselRef.current.style.transition = 'none';
          carouselRef.current.style.transform = `translateX(-${itemWidth * cardsAmountPerStep}px)`;
          // force reflow
          // eslint-disable-next-line @typescript-eslint/no-unused-expressions
          carouselRef.current.offsetWidth;
          // 3) after a short delay (so image will be loaded), animate to 0 so new item becomes visible with ease-out animation
          carouselRef.current.style.transition = `transform ${STEP_TRANSITION_MS}ms ease-out 500ms`;
          carouselRef.current.style.transform = 'translateX(0px)';
        }
      };

      stepTimeoutId = setInterval(runStep, rotationInterval);

      return () => {
        if (stepTimeoutId) {
          clearInterval(stepTimeoutId);
        }
      };
    }, [carouselCurrentItems.length, rotationInterval, sliderItemsLength]);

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
            logo={logo}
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
            {carouselCurrentItems.map(({ key, ...item }) => {
              if (!ItemComponent || !item.internalGameId) {
                return null;
              }

              return (
                <ItemComponent
                  key={key}
                  {...item}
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
