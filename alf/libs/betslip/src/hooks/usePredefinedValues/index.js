import { useCallback, useMemo } from 'react';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';

export const usePredefinedValues = (defaultAmounts) => {
  const userId = useUserStore('id');
  const defaultValues = {
    0: defaultAmounts[0],
    1: defaultAmounts[1],
    2: defaultAmounts[2]
  };
  const storageValues = getLocalStorageValue(
    `${LOCAL_STORAGE_KEYS.BETSLIP_PREDEFINED_VALUES}_${userId}`,
    defaultValues
  );
  const setStorageValues = useCallback(
    (value) =>
      setLocalStorageValue(
        `${LOCAL_STORAGE_KEYS.BETSLIP_PREDEFINED_VALUES}_${userId}`,
        { ...defaultValues, ...value }
      ),
    [userId]
  );

  return useMemo(
    () => [{ ...defaultValues, ...storageValues }, setStorageValues],
    [storageValues]
  );
};
