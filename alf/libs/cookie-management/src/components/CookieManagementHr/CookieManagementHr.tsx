import { useCallback, useEffect, useState } from 'react';
import { isFunction } from 'lodash-es';
import {
  useCookieManagementEnabled,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useLocation } from '@namespace/i18n';
import { CookieManagementModal } from '../../common/CookieManagementModal';
import { useCookieBotManagement } from '../../hooks/useCookieBotManagement';
import { cookieManagementActions, useCookieManagementStore } from '../../store';

const { UPDATE_COOKIE_MANAGEMENT_TYPE } = cookieManagementActions;

export const CookieManagementHr = () => {
  const { cookieManagement = {} } = useOtherSettings();
  const { cookieTypes = [], isCookieBotEnabled = false } = cookieManagement;

  const cookieManagementEnabled = useCookieManagementEnabled();

  const {
    cookieManagementType,
    prevCookieManagementType,
    showCookieManagementOnCookieDeclarationPage
  } = useCookieManagementStore();

  const [customizeCookie, setCustomizeCookie] = useState(false);
  const [selectionCookies, setSelectionCookies] = useState<string[]>(
    prevCookieManagementType
      ? prevCookieManagementType.split(',')
      : Object.keys(cookieTypes)
  );

  const { pathname = '' } = useLocation();

  const { isIOS } = useDeviceStore();

  const { cookieDeclaration } = useGeneralRoutes();
  const isCookieDeclarationPage = pathname.includes(cookieDeclaration);

  useCookieBotManagement();

  useEffect(() => {
    if (prevCookieManagementType) {
      setSelectionCookies(prevCookieManagementType.split(','));
    }
  }, [setSelectionCookies, prevCookieManagementType]);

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
      };
    }
  }, [
    isCookieBotEnabled,
    cookieManagementEnabled,
    UPDATE_COOKIE_MANAGEMENT_TYPE,
    cookieManagementType,
    cookieTypes
  ]);

  const onCustomizeCookieClick = useCallback(
    () => setCustomizeCookie(true),
    []
  );

  if (
    isCookieBotEnabled ||
    cookieManagementType ||
    !cookieManagementEnabled ||
    (isCookieDeclarationPage && !showCookieManagementOnCookieDeclarationPage)
  ) {
    return null;
  }

  const enableCookieManagement =
    !cookieManagementType &&
    cookieManagementEnabled &&
    (!isCookieDeclarationPage ||
      (isCookieDeclarationPage && showCookieManagementOnCookieDeclarationPage));

  return (
    <CookieManagementModal
      customizeCookie={customizeCookie}
      cookieTypes={cookieTypes}
      selectionCookies={selectionCookies}
      onCustomizeCookieClick={onCustomizeCookieClick}
      fixScrollDeps={enableCookieManagement && !isIOS}
      setSelectionCookies={setSelectionCookies}
      isStrictMode={true}
    />
  );
};
