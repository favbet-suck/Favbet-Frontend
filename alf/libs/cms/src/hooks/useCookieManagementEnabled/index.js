import {
  COOKIES_KEYS,
  getCookie,
  getCountryIdFromCookie,
  IS_PRERENDER
} from '@namespace/helpers';
import { useOtherSettings, useSiteConfig } from '../../storeSettings';

export const useCookieManagementEnabled = () => {
  const { cookieManagement = {} } = useOtherSettings();
  const { isShowCookieManagement = false, availableCountries } =
    cookieManagement;
  const cookieCountryId = getCountryIdFromCookie();

  const { defaultCountry = 'UA' } = useSiteConfig();

  const countryId = cookieCountryId || defaultCountry;

  const nativeAppData = getCookie(COOKIES_KEYS.NATIVE_APP);
  return (
    isShowCookieManagement &&
    (!availableCountries?.length ||
      availableCountries?.some((country) => country === countryId)) &&
    !IS_PRERENDER &&
    !nativeAppData
  );
};
