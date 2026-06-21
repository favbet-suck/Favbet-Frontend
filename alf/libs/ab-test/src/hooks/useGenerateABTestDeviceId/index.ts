import { useEffect } from 'react';
import { v4 as uuid } from 'uuid';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';

const useGenerateABTestDeviceId = () => {
  useEffect(() => {
    const currentDeviceId = getLocalStorageValue(
      LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID
    );

    if (!currentDeviceId) {
      const deviceId = uuid();

      setLocalStorageValue(LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID, deviceId);
    }
  }, []);
};

export default useGenerateABTestDeviceId;
