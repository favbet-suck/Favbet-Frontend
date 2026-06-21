import { useCallback, useEffect, useState } from 'react';
import { isFunction } from 'lodash-es';
import {
  useCookieManagementEnabled,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { CookieManagementModal } from '../../common/CookieManagementModal';
import { CookieNotification } from '../../common/CookieNotification';
import { useCookieBotManagement } from '../../hooks/useCookieBotManagement';
import { cookieManagementActions, useCookieManagementStore } from '../../store';
import { CookieManagementType } from '../../types';

const {
  SET_CUSTOMIZE_COOKIE,
  UPDATE_COOKIE_MANAGEMENT_TYPE,
  SET_COOKIE_MANAGEMENT_TYPE
} = cookieManagementActions;

export const CookieManagement = () => {
  const { language } = useI18n();
  const { isIOS } = useDeviceStore();

  const { cookieManagement = {} } = useOtherSettings();
  const { cookieTypes = [], isCookieBotEnabled = false } = cookieManagement;

  const {
    customizeCookie,
    cookieManagementType,
    prevCookieManagementType,
    showCookieManagementOnCookieDeclarationPage
  } = useCookieManagementStore();

  const [selectionCookies, setSelectionCookies] = useState<string[]>(
    prevCookieManagementType
      ? prevCookieManagementType.split(',')
      : Object.keys(cookieTypes)
  );

  const cookieManagementEnabled = useCookieManagementEnabled();

  const { cookieDeclaration } = useGeneralRoutes();
  const { pathname = '' } = useLocation();
  const isCookieDeclarationPage = pathname.includes(cookieDeclaration);

  useCookieBotManagement();

  useEffect(() => {
    if (prevCookieManagementType) {
      setSelectionCookies(prevCookieManagementType.split(','));
    }
  }, [setSelectionCookies, prevCookieManagementType]);

  const onCustomizeCookieClick = useCallback(
    () => SET_CUSTOMIZE_COOKIE(true),
    [SET_CUSTOMIZE_COOKIE]
  );

  useEffect(() => {
    if (cookieManagementEnabled) {
      window.showCookieManagement = () => {
        if (
          isCookieBotEnabled &&
          window.Cookiebot &&
          isFunction(window.Cookiebot.renew)
        ) {
          window.Cookiebot.renew();
        }

        UPDATE_COOKIE_MANAGEMENT_TYPE(cookieManagementType, cookieTypes);

        onCustomizeCookieClick();
      };
    }
  }, [
    cookieManagementEnabled,
    onCustomizeCookieClick,
    cookieManagementType,
    cookieTypes,
    UPDATE_COOKIE_MANAGEMENT_TYPE
  ]);

  const onCloseModal = useCallback(() => {
    SET_CUSTOMIZE_COOKIE(false);
    if (prevCookieManagementType) {
      SET_COOKIE_MANAGEMENT_TYPE(prevCookieManagementType);
    }
  }, [
    SET_CUSTOMIZE_COOKIE,
    SET_COOKIE_MANAGEMENT_TYPE,
    prevCookieManagementType
  ]);

  const onAllowAllClick = useCallback(() => {
    SET_COOKIE_MANAGEMENT_TYPE(
      Object.keys(cookieTypes).join(',') as CookieManagementType,
      language
    );
  }, [cookieTypes, language, SET_COOKIE_MANAGEMENT_TYPE]);

  if (
    isCookieBotEnabled ||
    cookieManagementType ||
    !cookieManagementEnabled ||
    (isCookieDeclarationPage && !showCookieManagementOnCookieDeclarationPage)
  ) {
    return null;
  }

  const enableCookieManagement =
    !cookieManagementType && cookieManagementEnabled;

  return (
    <>
      {customizeCookie && (
        <CookieManagementModal
          customizeCookie={customizeCookie}
          cookieTypes={cookieTypes}
          selectionCookies={selectionCookies}
          onCustomizeCookieClick={onCustomizeCookieClick}
          setSelectionCookies={setSelectionCookies}
          onCloseModal={onCloseModal}
          fixScrollDeps={enableCookieManagement && !isIOS}
          isStrictMode={false}
        />
      )}
      {!customizeCookie && (
        <CookieNotification
          onCustomizeCookieClick={onCustomizeCookieClick}
          onAllowAllClick={onAllowAllClick}
        />
      )}
    </>
  );
};
