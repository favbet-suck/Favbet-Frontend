import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { getABTest } from '../../api/getABTest';
import { abTestActions } from '../../store';

const { SET_AB_TEST } = abTestActions;

export const useFetchABTests = () => {
  const deviceId = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID,
    ''
  );

  const fetchABTest = async () => {
    const activeTests = await getABTest(deviceId);

    SET_AB_TEST(activeTests);
  };

  return fetchABTest;
};
