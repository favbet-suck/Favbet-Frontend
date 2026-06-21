import { useEffect } from 'react';
import { removeCookie } from '@namespace/helpers';
import { FE_TEST_COOKIE } from '../../constants';
import { abTestActions } from '../../store';
import { FETestsInitConfig } from '../../store/types';

const { INIT_FE_TESTS } = abTestActions;

const useInitFETests = (feTests?: FETestsInitConfig) => {
  useEffect(() => {
    if (feTests?.length) {
      INIT_FE_TESTS(feTests);
    } else {
      removeCookie(FE_TEST_COOKIE);
    }
  }, [feTests?.length]);
};

export default useInitFETests;
