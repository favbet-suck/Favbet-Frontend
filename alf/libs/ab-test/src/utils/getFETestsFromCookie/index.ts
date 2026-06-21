import { getCookie } from '@namespace/helpers';
import { FE_TEST_COOKIE } from '../../constants';

const getFETestsFromCookie = () => {
  try {
    const abTestMap = getCookie(FE_TEST_COOKIE, '');
    if (abTestMap) {
      return JSON.parse(abTestMap);
    }
    return {};
  } catch {
    return {};
  }
};

export default getFETestsFromCookie;
