import { useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { getABTestWithAdd } from '../../api/getABTestWithAdd';
import { abTestActions } from '../../store';
import { useFetchABTests } from '../useFetchABTests';

const { SET_AB_TEST } = abTestActions;

const useInitABTests = () => {
  const { userInfoLoaded } = useUserInfoLoaded();

  const deviceId = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID,
    ''
  );
  const fetchABTest = useFetchABTests();

  const { abTests } = useOtherSettings();
  const filteredTests = useMemo(
    () =>
      abTests
        ?.map(
          ({ isAddOnPageInit, ...rest }: { isAddOnPageInit: boolean }) =>
            isAddOnPageInit && rest
        )
        ?.filter(Boolean),
    [abTests]
  );

  useEffect(() => {
    if (deviceId && userInfoLoaded) {
      if (!isEmpty(filteredTests)) {
        const assignABTests = async () => {
          const newAbTests = await getABTestWithAdd(deviceId, filteredTests);
          SET_AB_TEST(newAbTests);
        };

        assignABTests();
      } else {
        fetchABTest();
      }
    }
  }, [deviceId, filteredTests, userInfoLoaded]);
};

export default useInitABTests;
