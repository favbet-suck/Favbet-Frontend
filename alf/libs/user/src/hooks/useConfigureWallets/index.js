import { useEffect } from 'react';
import { userActions, useUserStore } from '../../store';

const { CONFIGURE_WALLETS } = userActions;

export const useConfigureWallets = () => {
  const userId = useUserStore('id');

  useEffect(() => {
    if (userId) {
      CONFIGURE_WALLETS();
    }
  }, [userId]);
};
