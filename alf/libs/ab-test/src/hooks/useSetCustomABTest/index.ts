import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { getABTestWithAdd } from '../../api/getABTestWithAdd';
import { abTestActions } from '../../store';
import { ABTestConfig } from '../../store/types';

const { SET_AB_TEST } = abTestActions;

const useSetCustomABTest = (abTestName: string) => {
  const deviceId = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID,
    ''
  );
  const { abTests } = useOtherSettings();
  const requiredABTest = abTests?.find(
    (test: ABTestConfig) => test?.name === abTestName
  );

  return useCallback(async () => {
    if (deviceId && !isEmpty(requiredABTest)) {
      const fetchedAbTests = await getABTestWithAdd(deviceId, [
        {
          name: requiredABTest?.name
        }
      ]);
      if (!isEmpty(fetchedAbTests)) {
        SET_AB_TEST(fetchedAbTests);

        return fetchedAbTests[0]?.group;
      }
    }

    return null;
  }, [deviceId, requiredABTest]);
};

export default useSetCustomABTest;
