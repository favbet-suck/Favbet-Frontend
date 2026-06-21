import { useEffect } from 'react';
import {
  bulletSubscribe,
  bulletUnsubscribe,
  socketSubscribe,
  socketUnsubscribe
} from '@namespace/socket';
import { PREWAGER_WALLET_PREFIX } from '@namespace/user';
import { userActions } from '@namespace/user/src/store';

const { UPDATE_WALLET_BALANCE, SET_BONUS_WALLET } = userActions;

type BalanceBulletData = {
  summ: string;
  wallet_hash: string;
  wallet_id: string;
  action: string;
  currency: string;
};

export const useBalanceBullet = () => {
  const handler = (data: BalanceBulletData) => {
    const {
      summ: deposit,
      wallet_hash: walletHash,
      wallet_id: walletId = '',
      currency: walletCurrency
    } = data;
    if (walletId.includes(PREWAGER_WALLET_PREFIX)) {
      SET_BONUS_WALLET({ deposit, walletCurrency });
    } else {
      UPDATE_WALLET_BALANCE({
        walletHash,
        deposit: Number(deposit),
        walletCurrency
      });
    }
  };

  const handleExtPaySys = () => {};

  useEffect(() => {
    socketSubscribe({
      name: 'balance-bullet',
      types: ['deposit'],
      callback: (data: BalanceBulletData) => {
        if (data.action === 'update') {
          handler(data);
        }
      }
    });

    bulletSubscribe({
      name: 'ext_pay_sys',
      types: ['ext_pay_sys'],
      callback: handleExtPaySys
    });

    return () => {
      socketUnsubscribe('balance-bullet');
      bulletUnsubscribe('ext_pay_sys');
    };
  }, []);
};
