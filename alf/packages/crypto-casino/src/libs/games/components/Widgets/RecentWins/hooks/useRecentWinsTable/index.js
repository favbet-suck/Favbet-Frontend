import { useEffect, useMemo, useRef, useState } from 'react';
import { isEmpty, map } from 'lodash-es';
import { useGamesData, useRealTimeWinsData } from '@namespace/games';
import { useGamesLaunchIdToGameId } from '@namespace/games/src/store';
import { useI18n } from '@namespace/i18n';
import { useFiatExchange } from '@namespace/user';
import { useBettingCurrency } from '@namespace/user/src/store';
import { makeFormatters } from '../../utils/makeFormatters';

const addNewItem = (newItem, prev, limitToShow) => {
  // If we're at or above the limit, remove the oldest item (FIFO) and add new one at the top
  if (prev.length >= limitToShow) {
    return [newItem, ...prev.slice(0, -1)];
  }

  // If we haven't reached the limit yet, add the new item at the top
  return [newItem, ...prev];
};

export const useRecentWinsTable = ({
  limit = 60,
  gameList = 'all',
  minAmountFilterConfig,
  fakeWinsConfig,
  limitToShow = 10,
  updateSpeedMs = 500,
  setIsError = () => {}
}) => {
  const games = useGamesData();
  const launchIdToGameId = useGamesLaunchIdToGameId();

  const { c } = useI18n();
  const bettingCurrency = useBettingCurrency('USD');
  const { convertToFiat } = useFiatExchange();
  const currencySymbol = c.formatCurrencySymbol(bettingCurrency);
  const { formatFiat, formatMultiplier } = useMemo(
    () => makeFormatters(convertToFiat, currencySymbol),
    [convertToFiat, currencySymbol]
  );

  const intervalRef = useRef(null);
  const currentIndexRef = useRef(0);

  const { isLoading, currentItems, nextRealTimeWinsItemsRef } =
    useRealTimeWinsData({
      gameList,
      gamesList: games,
      fakeWinsConfig,
      minAmountFilterConfig,
      itemsAmount: limit,
      rotationDurationMs: (updateSpeedMs * limit) / 2,
      shouldCountMultiplier: true,
      setIsError
    });

  const [displayedItems, setDisplayedItems] = useState([]);

  useEffect(() => {
    setDisplayedItems(currentItems.slice(0, limitToShow));
  }, [currentItems, limitToShow]);

  // Continuous interval to add new items - either from nextRealTimeWinsItemsRef or cycling through carouselCurrentItems
  useEffect(() => {
    if (currentItems.length === 0) {
      return undefined;
    }

    // Stop progressive display if fake wins are disabled or we have a few real items to avoid repeating of the same data before requesting more
    const isFakeWinsDisabled = isEmpty(fakeWinsConfig);
    const hasEnoughRealItems = currentItems.length >= limitToShow * 2;
    const shouldStopProgressiveDisplay =
      isFakeWinsDisabled && !hasEnoughRealItems;

    if (shouldStopProgressiveDisplay) {
      // Clear any existing interval and stop progressive display
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return undefined;
    }

    const startProgressiveDisplay = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(() => {
        // First try to get items from nextRealTimeWinsItemsRef (fresh data)
        if (nextRealTimeWinsItemsRef.current.length > 0) {
          const newItem = nextRealTimeWinsItemsRef.current[0];
          nextRealTimeWinsItemsRef.current =
            nextRealTimeWinsItemsRef.current.slice(1);

          setDisplayedItems((prev) => addNewItem(newItem, prev, limitToShow));
        } else {
          // Fallback: cycle through existing carouselCurrentItems to keep table active
          const currentIndex = currentIndexRef.current;

          if (currentIndex >= currentItems.length) {
            currentIndexRef.current = 0;
          }

          const newItem = currentItems[currentIndexRef.current];
          currentIndexRef.current += 1;

          setDisplayedItems((prev) => addNewItem(newItem, prev, limitToShow));
        }
      }, updateSpeedMs);
    };

    startProgressiveDisplay();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [
    currentItems,
    limitToShow,
    updateSpeedMs,
    nextRealTimeWinsItemsRef,
    fakeWinsConfig
  ]);

  const data = useMemo(() => {
    return map(displayedItems, (item) => {
      const {
        userId,
        internalGameId,
        amount,
        currency,
        previousBetAmount,
        multiplier
      } = item;

      const gameId = launchIdToGameId?.[internalGameId];
      const gameName = games?.[gameId]?.gameName || '-';

      return {
        game: gameName,
        player: userId ?? '—',
        bet: formatFiat(previousBetAmount, currency),
        multiplier: formatMultiplier(multiplier, amount, previousBetAmount),
        win: formatFiat(amount, currency)
      };
    });
  }, [displayedItems, games, launchIdToGameId, formatFiat, formatMultiplier]);

  return { data, isLoading };
};
