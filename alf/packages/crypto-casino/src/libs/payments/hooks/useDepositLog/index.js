import { useEffect, useState } from 'react';
import {
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { usePaymentNetwork } from '../usePaymentNetwork';
import { usePaymentService } from '../usePaymentService';

export const useDepositLog = () => {
  const logOptimove = useLogOptimove();
  const { activeNetworkValue } = usePaymentNetwork();
  const { activeCurrencyCode } = usePaymentService();

  const [activeBonus, setActiveBonus] = useState(
    getLocalStorageValue(LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS)
  );

  useEffect(() => {
    if (activeCurrencyCode && activeNetworkValue) {
      logAction(LOG_ACTIONS.CRYPTO_DEPOSIT_SELECT, {
        deposit_currency: activeCurrencyCode,
        network: activeNetworkValue,
        bonus_name: activeBonus?.toString() || null
      });

      logOptimove(OPTIMOVE_EVENTS.CRYPTO_DEPOSIT_SELECT, {
        deposit_currency: activeCurrencyCode,
        network: activeNetworkValue,
        bonus_name: activeBonus?.toString() || null
      });
    }
  }, [activeCurrencyCode, activeNetworkValue, activeBonus]);

  return { onBonusChange: setActiveBonus };
};
