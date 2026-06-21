import { useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms/src/store/siteSettings/context';
import {
  COOKIES_KEYS,
  getCountryIdFromCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import { useUserStore } from '../../store';

const { USER_SEGMENTS_FILTER } = LOCAL_STORAGE_KEYS;

export const useGetCountryId = () => {
  const cookieCountryId = getCountryIdFromCookie();
  const { countries: storageCountryId } = getLocalStorageValue(
    USER_SEGMENTS_FILTER,
    {}
  );
  const countryId = useUserStore('countryId');

  const [settings] = useContext(SiteSettingsContext);
  const { siteConfig = {}, ssr } = settings || {};
  const { defaultCountry = 'UA' } = siteConfig;
  const ssrCountryId = ssr?.cookies[COOKIES_KEYS.COUNTRY_ID];

  return (
    countryId ||
    storageCountryId ||
    cookieCountryId ||
    ssrCountryId ||
    defaultCountry
  );
};
