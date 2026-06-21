import { useCallback, useEffect, useRef, useState } from 'react';
import { isBoolean, throttle } from 'lodash-es';
import { waitForElement } from '@namespace/helpers';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { CASINO_TYPE } from '../../constants';
import {
  gamesStoreActions,
  useIsCmsPragmaticLiveDataLoaded,
  useIsFeedDataLoaded,
  useProvider,
  useUnsortedGamesByProvider
} from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useGetPragmaticData } from '../useGetPragmaticData';

const { SET_PRAGMATIC_GAMES_LIVE_DATA, GET_PRAGMATIC_INNER_GAMES_IDS } =
  gamesStoreActions;

interface PragmaticDataProps {
  casinoType: CasinoTypeUnion;
  defaultFeedName: string;
  isCategoriesLoaded?: boolean;
}

export const usePragmaticData = ({
  casinoType,
  defaultFeedName,
  isCategoriesLoaded
}: PragmaticDataProps) => {
  const { currency } = useActiveWalletFields(['currency']);
  const refPragmaticData = useRef<{ tableKey?: string }[] | null>(null);
  const {
    defaultCurrency,
    forceCurrency,
    pragmaticScriptSrc,
    pragmaticWSUrl,
    casinoId,
    pragmaticProviderId,
    isPragmaticEnabled
  } = useGetPragmaticData();

  const pragmaticProvider = useProvider(pragmaticProviderId);
  const isCmsPragmaticLiveDataLoaded = useIsCmsPragmaticLiveDataLoaded();

  const isFeedLoaded = useIsFeedDataLoaded(defaultFeedName);

  const isLoaded = isBoolean(isCategoriesLoaded)
    ? isCategoriesLoaded
    : isFeedLoaded;

  const [isPragmaticScriptLoaded, setIsPragmaticScriptLoaded] = useState(false);

  const isSubscribingStartedRef = useRef(false);
  const isCmsPragmaticLiveInfoQueriedRef = useRef(false);

  const pragmaticGames = Object.values(
    useUnsortedGamesByProvider(pragmaticProviderId)
  );

  const onSetPragmaticDataRef = useRef(
    throttle((data, callback) => {
      callback();
      SET_PRAGMATIC_GAMES_LIVE_DATA(data);
    }, 3000)
  );

  const onSetPragmaticData = onSetPragmaticDataRef.current;

  const preparedCurrency = forceCurrency || currency || defaultCurrency;

  const onMessage = useCallback(
    (data?: { tableKey: string }) => {
      if (data?.tableKey) {
        window.dga?.subscribe(casinoId, data.tableKey, preparedCurrency);
      }

      refPragmaticData.current?.push({
        ...(data ?? {})
      });
      onSetPragmaticData(refPragmaticData.current, () => {
        refPragmaticData.current = [];
      });
    },
    [
      onSetPragmaticData,
      refPragmaticData,
      casinoId,
      defaultCurrency,
      preparedCurrency,
      casinoType
    ]
  );

  const subscribeToWS = useCallback(() => {
    if (
      !window.dga ||
      !casinoId ||
      !pragmaticWSUrl ||
      isSubscribingStartedRef.current
    ) {
      return;
    }
    isSubscribingStartedRef.current = true;
    window.dga.connect(pragmaticWSUrl);
    window.dga.onConnect = () => {
      if (window.dga) {
        window.dga.available(casinoId);
        window.dga.onMessage = onMessage;
      }
    };
  }, [currency, defaultCurrency, pragmaticGames, casinoId, pragmaticWSUrl]);

  useEffect(() => {
    if (
      isPragmaticEnabled &&
      !isCmsPragmaticLiveDataLoaded &&
      isLoaded &&
      pragmaticProvider?.serviceId &&
      pragmaticGames.length &&
      casinoType === CASINO_TYPE.CASINO_LIVE &&
      !isCmsPragmaticLiveInfoQueriedRef.current
    ) {
      GET_PRAGMATIC_INNER_GAMES_IDS(Number(pragmaticProvider.serviceId));
      isCmsPragmaticLiveInfoQueriedRef.current = true;
    }
  }, [
    isPragmaticEnabled,
    isCmsPragmaticLiveDataLoaded,
    isLoaded,
    pragmaticProvider?.serviceId,
    pragmaticGames.length,
    casinoType
  ]);

  useEffect(() => {
    if (isPragmaticEnabled && pragmaticScriptSrc) {
      waitForElement('#casino-games-wrapper', { timeout: 200 })
        .then(() => {
          if (document.querySelector(`script[src="${pragmaticScriptSrc}"]`)) {
            setIsPragmaticScriptLoaded(true);
            return;
          }
          const script = document.createElement('script');

          script.onload = () => setIsPragmaticScriptLoaded(true);
          script.src = pragmaticScriptSrc;
          document.querySelector('#casino-games-wrapper')?.appendChild(script);
        })
        .catch((error) => {
          console.error('Failed to find casino-games-wrapper:', error);
        });
    }
  }, [isPragmaticEnabled, pragmaticScriptSrc]);

  useEffect(() => {
    (async () => {
      try {
        if (casinoType !== CASINO_TYPE.CASINO_LIVE) {
          return;
        }
        if (!isPragmaticEnabled) {
          return;
        }
        // we have to load CmsPragmaticLiveData for casino-live to associate gameLaunchId with a provider inner gameid
        if (!isCmsPragmaticLiveDataLoaded) {
          return;
        }
        if (!isPragmaticScriptLoaded) {
          return;
        }
        if (!pragmaticGames.length) {
          return;
        }
        if (window.dga?.websocket) {
          return;
        }
        if (!isLoaded) {
          return;
        }
        await subscribeToWS();
      } catch (e) {
        console.warn(e);
      }
    })();
  }, [
    isPragmaticEnabled,
    pragmaticGames.length,
    isCmsPragmaticLiveDataLoaded,
    isPragmaticScriptLoaded,
    casinoType,
    isLoaded
  ]);

  const disconnectWS = () => {
    if (window.dga?.websocket) {
      window.dga.disconnect();
      window.dga = null;
    }

    setIsPragmaticScriptLoaded(false);
  };

  useEffect(() => {
    return () => {
      disconnectWS();
      onSetPragmaticData.cancel();
    };
  }, []);
};
