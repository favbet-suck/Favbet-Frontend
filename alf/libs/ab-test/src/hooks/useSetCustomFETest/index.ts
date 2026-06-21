import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { abTestActions } from '../../store';
import { FETestConfig } from '../../store/types';

const { ADD_FE_TEST } = abTestActions;

const useSetCustomFETest = (feTestName: string) => {
  const { feTests } = useOtherSettings();
  const requiredFETest = feTests?.find(
    (test: FETestConfig) => test.name === feTestName
  );

  const setFETestVariant = () => {
    if (requiredFETest) {
      return ADD_FE_TEST(requiredFETest);
    }
    return null;
  };

  return setFETestVariant;
};

export default useSetCustomFETest;
