import { useEffect } from 'react';
import { camelizeKeys } from 'humps';
import {
  socketSend,
  socketSubscribe,
  socketUnsubscribe
} from '@namespace/socket';
import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';
import { inHouseJackpotsActions } from '../../jackpotsStore';
import { JackpotsType, JackpotWin } from '../../types';

export type UseSubscribeToInHouseJackpotConfigArgType = {
  disableJackpotsUpdate?: boolean;
  disableJackpotsWins?: boolean;
};

export const useSubscribeToInHouseJackpot = (
  showInhouseJackpot: boolean,
  configArgs: UseSubscribeToInHouseJackpotConfigArgType | undefined
) => {
  const { disableJackpotsUpdate = false, disableJackpotsWins = false } =
    configArgs ?? {};

  const { SET_IN_HOUSE_JACKPOTS, SET_IN_HOUSE_JACKPOT_WIN } =
    inHouseJackpotsActions;

  const defaultCurrency = useUserStore('defaultCurrency') || '';
  const { currency = '' } = useActiveWalletFields(['currency']);
  const userCurrency = (currency || defaultCurrency).toUpperCase();

  useEffect(() => {
    (async () => {
      try {
        if (!showInhouseJackpot) {
          return;
        }

        if (!disableJackpotsWins) {
          socketSubscribe({
            name: 'jackpot_wins',
            types: ['jackpot_wins'],
            callback: ({ data }: { data: JackpotWin | null }) => {
              SET_IN_HOUSE_JACKPOT_WIN(camelizeKeys(data));
            }
          });
        }

        if (!disableJackpotsUpdate) {
          socketSubscribe({
            name: 'jackpots_update',
            types: ['jackpots_update'],
            callback: ({ data }: { data: JackpotsType }) => {
              SET_IN_HOUSE_JACKPOTS(data, userCurrency);
            }
          });

          // TODO: resend this message in case of reconnect
          const initialJackpotsInfo = await socketSend({
            cmd: 'subscribe_jackpot_updates'
          });
          SET_IN_HOUSE_JACKPOTS(initialJackpotsInfo.data, userCurrency);
        }
      } catch (e) {
        console.warn(e);
      }
    })();

    return () => {
      if (!showInhouseJackpot) {
        return;
      }

      if (!disableJackpotsWins) {
        socketUnsubscribe('jackpot_wins');
      }

      if (!disableJackpotsUpdate) {
        socketUnsubscribe('jackpots_update');
        socketSend({ cmd: 'unsubscribe_jackpot_updates' });
      }
    };
  }, [
    showInhouseJackpot,
    userCurrency,
    SET_IN_HOUSE_JACKPOTS,
    SET_IN_HOUSE_JACKPOT_WIN
  ]);
};
