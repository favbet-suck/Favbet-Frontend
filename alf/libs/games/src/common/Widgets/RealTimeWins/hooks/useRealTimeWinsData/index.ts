import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { Camelized } from 'humps';
import { isEmpty, times, uniqueId } from 'lodash-es';
import { IS_USE_PLEX_API } from '../../../../../constants';
import {
  realTimeWins,
  useGetLoadFeedGamesCallback
} from '../../../../../hooks';
import type { ISingleRealTimeWin } from '../../../../../hooks/api/realTimeWins';
import { useGamesLaunchIdToGameId } from '../../../../../store';
import { INormalizedGame } from '../../../../../types';
import { CASINO_TYPE_FOR_REQUEST, LIMIT } from '../../constants';
import { RealTimeWinItem } from '../../types';
import { generateFakeWin, mergeRealTimeWins } from '../../utils';
import { WinConfig } from '../../utils/generateFakeWin';
import { useFilterRealTimeWins } from '../useFilterRealTimeWins';

type UseRealTimeWinsDataParams = {
  gameList?: string;
  gamesList: Record<string, INormalizedGame>;
  casinoType: keyof typeof CASINO_TYPE_FOR_REQUEST;
  fakeWinsConfig?: WinConfig;
  minAmountFilterConfig?: { amount?: number };
  itemsAmount: number;
  rotationDurationMs: number;
  shouldCountMultiplier?: boolean;
  setIsError?: (v: boolean) => void;
};

export const useRealTimeWinsData = ({
  gameList,
  gamesList,
  casinoType,
  fakeWinsConfig,
  minAmountFilterConfig,
  itemsAmount,
  rotationDurationMs,
  shouldCountMultiplier = false,
  setIsError
}: UseRealTimeWinsDataParams) => {
  const nextRealTimeWinsItemsRef = useRef<RealTimeWinItem[]>([]);
  const getRealtimeWinGameRef = useRef<
    null | ((isInitialCall?: boolean) => void)
  >(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isFetchingStartedRef = useRef(false);

  const launchIdToGameId = useGamesLaunchIdToGameId();
  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const filterWin = useFilterRealTimeWins(minAmountFilterConfig);

  const [isLoading, setIsLoading] = useState(true);
  const [currentItems, setCurrentItems] = useState<RealTimeWinItem[]>([]);

  const hasGames = useMemo(() => {
    return Object.keys(gamesList || {}).length > 0;
  }, [gamesList]);

  const getRealtimeWinGame = useCallback(
    async (isInitialCall?: boolean) => {
      let fetchedWins: Camelized<ISingleRealTimeWin>[] = [];
      let fetchedGamesList: Record<string, INormalizedGame> | undefined;
      let fetchedLaunchIdToGameId: Record<string | number, string> | undefined;

      try {
        const {
          data: { items = [] }
        } = await realTimeWins({
          limit: itemsAmount || LIMIT,
          gameList: gameList || CASINO_TYPE_FOR_REQUEST[casinoType]
        });

        fetchedWins = items;

        const uniqueIdsArray = [
          ...new Set(fetchedWins.map(({ internalGameId }) => internalGameId))
        ];

        if (IS_USE_PLEX_API && !isEmpty(uniqueIdsArray)) {
          const plexRes = await fetchGamesPlex({
            filter: {
              launchId: uniqueIdsArray.slice(0, itemsAmount || LIMIT),
              limit: itemsAmount || LIMIT
            }
          });
          // @ts-expect-error todo: fix types
          const { games = {}, newLaunchIdToGameId = {} } = plexRes || {};

          fetchedGamesList = { ...gamesList, ...games };
          fetchedLaunchIdToGameId = {
            ...launchIdToGameId,
            ...newLaunchIdToGameId
          };
        }
      } catch (error) {
        console.error('Error fetching real-time wins:', error);
        setIsError?.(true);
      }

      startTransition(() => {
        const filteredWins = filterWin(
          fetchedWins,
          fetchedGamesList,
          fetchedLaunchIdToGameId
        );

        const preparedWins: RealTimeWinItem[] = filteredWins
          .slice(0, itemsAmount)
          .map((item) => ({
            ...item,
            amount: Number(item?.amount),
            key: uniqueId('item_')
          }));

        const gamesArray = gamesList ? Object.values(gamesList) : [];

        const shouldGenerateFakeWins =
          !isEmpty(fakeWinsConfig) && preparedWins.length < itemsAmount;

        const fakeWinsCount = (itemsAmount || 0) - preparedWins.length;

        const fakeWins = shouldGenerateFakeWins
          ? times(fakeWinsCount, () =>
              generateFakeWin(gamesArray, fakeWinsConfig, shouldCountMultiplier)
            )
          : [];

        const mergedWins = mergeRealTimeWins(preparedWins, fakeWins);

        if (isInitialCall) {
          setCurrentItems(mergedWins);
          setIsLoading(false);
        } else {
          nextRealTimeWinsItemsRef.current = [
            ...nextRealTimeWinsItemsRef.current,
            ...mergedWins
          ];
        }
      });
    },
    [
      casinoType,
      fetchGamesPlex,
      itemsAmount,
      gamesList,
      filterWin,
      gameList,
      fakeWinsConfig,
      shouldCountMultiplier,
      setIsError,
      launchIdToGameId
    ]
  );

  getRealtimeWinGameRef.current = getRealtimeWinGame;

  useEffect(() => {
    if (hasGames && !isFetchingStartedRef.current) {
      isFetchingStartedRef.current = true;

      getRealtimeWinGameRef.current?.(true);

      timeoutRef.current = setTimeout(
        () => getRealtimeWinGameRef.current?.(),
        rotationDurationMs / 2
      );

      intervalRef.current = setInterval(
        () => getRealtimeWinGameRef.current?.(),
        rotationDurationMs * 2
      );
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      isFetchingStartedRef.current = false;
    };
  }, [hasGames, rotationDurationMs]);

  return {
    hasGames,
    isLoading,
    getRealtimeWinGame,
    currentItems,
    setCurrentItems,
    nextRealTimeWinsItemsRef,
    getRealtimeWinGameRef
  };
};
