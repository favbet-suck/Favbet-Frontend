import { useContext, useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import {
  SiteSettingsContext,
  useCookieManagementEnabled
} from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useCookieManagementStore } from '@namespace/cookie-management';
import {
  COOKIE_MANAGEMENT_TYPES,
  COOKIES_KEYS,
  getCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  removeLocalStorageItem,
  setCookie,
  setLocalStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { userActions, useUserInfoLoaded } from '@namespace/user/src/store';

const { SET_USER_B_TAG } = userActions;

type AffiliateCookies = {
  b_tag?: string;
  [key: string]: string | undefined;
};

export const useAffiliateLink = () => {
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const {
    siteConfig = {} as SiteSettings['siteConfig'],
    otherSettings = {} as SiteSettings['otherSettings']
  } = settings || {};
  const { cookieManagement = {}, isSetLoginBTag = false } = otherSettings;
  const { cookieManagementType } = useCookieManagementStore();
  const cookieManagementEnabled = useCookieManagementEnabled();
  const { disableSendingAffiliateCookies = false } = cookieManagement;
  const { affiliateLink: parametersList, affiliateCookieLifeTime = 365 } =
    siteConfig;
  const { search } = useLocation();
  const { userInfoLoaded } = useUserInfoLoaded();
  const IS_ANALYTICAL = cookieManagementType?.includes(
    COOKIE_MANAGEMENT_TYPES.ANALYTICAL
  );

  // ?type_r=ia
  // &b_tag=a_2997b_1858c_brand_AffiliateId=141
  useEffect(() => {
    const affiliateCookies = getLocalStorageValue<AffiliateCookies>(
      LOCAL_STORAGE_KEYS.AFFILIATE_COOKIES
    );
    const bTag = getCookie(COOKIES_KEYS.B_TAG, '') || affiliateCookies?.b_tag;
    SET_USER_B_TAG(bTag);

    if (search && parametersList && parametersList.length) {
      const query = new URLSearchParams(search);
      const link = query.get('link');

      const parsedParametersValuesList = parametersList.reduce<
        { key: string; value: string }[]
      >((acc, { parameter: item, cookieName }) => {
        const linkAffiliateParameter = query.get(item);
        if (linkAffiliateParameter) {
          query.delete(item);
          return [
            ...acc,
            {
              key: cookieName || item,
              value: linkAffiliateParameter
            }
          ];
        }
        return acc;
      }, []);

      if (parsedParametersValuesList.length) {
        const localStorageValues: Record<string, string> = {};
        for (const { key, value } of parsedParametersValuesList) {
          if (key === COOKIES_KEYS.B_TAG) {
            const affiliateTimestamp = getCookie(
              COOKIES_KEYS.AFFILIATE_TIMESTAMP,
              ''
            );

            if (bTag !== value || !affiliateTimestamp) {
              if (
                !cookieManagementEnabled ||
                (IS_ANALYTICAL && disableSendingAffiliateCookies)
              ) {
                setCookie(
                  COOKIES_KEYS.AFFILIATE_TIMESTAMP,
                  new Date().toISOString(),
                  { expires: affiliateCookieLifeTime }
                );
                SET_USER_B_TAG(value);
              } else {
                localStorageValues[COOKIES_KEYS.AFFILIATE_TIMESTAMP] =
                  new Date().toISOString();
              }
            }

            if (!cookieManagementEnabled && isSetLoginBTag) {
              setCookie(COOKIES_KEYS.LOGIN_BTAG, value, {
                expires: 1
              });
            }
          }
          if (
            !cookieManagementEnabled ||
            (IS_ANALYTICAL && disableSendingAffiliateCookies)
          ) {
            setCookie(key, value, { expires: affiliateCookieLifeTime });
          } else {
            localStorageValues[key] = value;
          }
          if (!isEmpty(localStorageValues)) {
            setLocalStorageValue(
              LOCAL_STORAGE_KEYS.AFFILIATE_COOKIES,
              localStorageValues
            );
          }
        }

        if (link) {
          window.location.replace(link);
        }
      }
    }
  }, [
    userInfoLoaded,
    parametersList,
    cookieManagementEnabled,
    IS_ANALYTICAL,
    disableSendingAffiliateCookies
  ]);

  useEffect(() => {
    if (
      cookieManagementEnabled &&
      cookieManagementType &&
      disableSendingAffiliateCookies
    ) {
      const affiliateInLocalStorage = getLocalStorageValue(
        LOCAL_STORAGE_KEYS.AFFILIATE_COOKIES,
        {}
      );

      if (IS_ANALYTICAL && !isEmpty(affiliateInLocalStorage)) {
        for (const [key, value] of Object.entries(affiliateInLocalStorage)) {
          if (key === COOKIES_KEYS.B_TAG) {
            SET_USER_B_TAG(value);
          }
          if (typeof value === 'string') {
            setCookie(key, value, { expires: affiliateCookieLifeTime });
          }
        }
      }

      if (affiliateInLocalStorage) {
        removeLocalStorageItem(LOCAL_STORAGE_KEYS.AFFILIATE_COOKIES);
      }
    }
  }, [
    IS_ANALYTICAL,
    cookieManagementType,
    cookieManagementEnabled,
    disableSendingAffiliateCookies
  ]);

  return null;
};
