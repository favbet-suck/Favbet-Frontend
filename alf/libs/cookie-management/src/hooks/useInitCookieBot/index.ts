import { useEffect } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { IS_PRERENDER } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { COOKIE_BOT_SCRIPT_ID, COOKIE_BOT_SCRIPT_SRC } from '../../constants';
import { useCookieManagementStore } from '../../store';

export const useInitCookieBot = (userInfoLoaded: boolean) => {
  const { language } = useI18n();

  const { pathname = '' } = useLocation();

  const { cookieDeclaration } = useGeneralRoutes();
  const isCookieDeclarationPage = pathname.includes(cookieDeclaration);

  const { cookieManagement = {} } = useOtherSettings();
  const {
    isShowCookieManagement = false,
    isCookieBotEnabled = false,
    cookieBotID = ''
  } = cookieManagement;

  const { showCookieManagementOnCookieDeclarationPage } =
    useCookieManagementStore();

  useEffect(() => {
    if (
      IS_PRERENDER ||
      !language ||
      !userInfoLoaded ||
      !isCookieBotEnabled ||
      !isShowCookieManagement
    ) {
      return undefined;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.id = COOKIE_BOT_SCRIPT_ID;
    script.src = COOKIE_BOT_SCRIPT_SRC;
    script.async = true;
    script.setAttribute('data-cbid', cookieBotID);
    script.setAttribute('data-culture', language);

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [
    userInfoLoaded,
    isCookieBotEnabled,
    isCookieDeclarationPage,
    isShowCookieManagement,
    language,
    showCookieManagementOnCookieDeclarationPage
  ]);
};
