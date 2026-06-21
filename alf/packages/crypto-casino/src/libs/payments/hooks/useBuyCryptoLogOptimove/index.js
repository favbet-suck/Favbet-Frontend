import { useEffect, useState } from 'react';
import { OPTIMOVE_EVENTS, useLogOptimove } from '@namespace/analytics';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';

export const useBuyCryptoLogOptimove = () => {
  const logOptimove = useLogOptimove();

  const [activeBonusId, setActiveBonusId] = useState(
    getLocalStorageValue(LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS)
  );

  useEffect(() => {
    logOptimove(OPTIMOVE_EVENTS.MOONPAY_DEPOSIT_SELECT, {
      bonus_id: activeBonusId?.toString() || null
    });
  }, [activeBonusId]);

  return { setActiveBonusId };
};
