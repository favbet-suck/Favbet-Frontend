import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router';
import {
  useGenerateABTestDeviceId,
  useInitABSegments,
  useInitABTests,
  useInitFETests
} from '@namespace/ab-test';
import { useGetMessages, useStatusesUpdate } from '@namespace/account';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking,
  useGA,
  useInitAmplitude,
  useInitAnalytics,
  usePageView
} from '@namespace/analytics';
import { useExposeBetslipApi } from '@namespace/betslip';
import { usePWBBonusesNotifications } from '@namespace/bonuses';
import {
  SupportChatPicker,
  useAutoOpenSupport,
  useWebim
} from '@namespace/chats';
import { useSupportChat } from '@namespace/chats/src/hooks/useSupportChat';
import {
  useGetSiteSettings,
  useOtherSettings,
  useUpdateTimeZone
} from '@namespace/cms';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import { REDIRECT_ACTIONS, useRedirectAction } from '@namespace/common';
import { useInitCookieBot } from '@namespace/cookie-management';
import { useUpdateDeviceStore } from '@namespace/device';
import { useShowAfterLoginJPNotifications } from '@namespace/games';
import {
  COOKIES_KEYS,
  getCookie,
  IS_PRERENDER,
  IS_SERVER_RENDER,
  removeCookie
} from '@namespace/helpers';
import { useI18n, useI18nStore } from '@namespace/i18n';
import { useNativeApp } from '@namespace/native-app';
import { NotificationCenterInit } from '@namespace/notification-center';
import { useAutoOpenAuth } from '@namespace/page-in-modal';
import {
  useBalanceBullet,
  useGetPaymentsConfigSW,
  useTransactionUpdatedEvent
} from '@namespace/payments-sw';
import { useSmarticoActions, useSmarticoWidget } from '@namespace/smartico';
import { useInitSnippets } from '@namespace/snippets';
import { useInitTelegramApp } from '@namespace/telegram-app';
import { useThemeComponents } from '@namespace/themes';
import {
  useAddictedUser,
  useConfigureWallets,
  useCryptoRates,
  useLimitsExceeded,
  useMandatoryDepositLimit,
  useRealityCheck,
  useSessionExpireCheck,
  useUnverifiedEmail,
  useUserBonusModel,
  useUserOptionsSubscribe,
  useVerificationStatusNotification
} from '@namespace/user';
import {
  useIsLoggedIn,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import { IS_ANONYMOUS_MODE, IS_WIDGET, useWidget } from '@namespace/widget';
import {
  useAddDataToWindow,
  useAffiliateLink,
  useAmplitudeInit,
  useBackUp,
  useDepositAnalytics,
  useFETestsSettings,
  useGetUserData,
  useInitLanguage,
  useLinkSlash,
  useLogWindowOptimove,
  usePostResizeListener,
  useRates,
  useSessionDurationNotice,
  useSetBodyTag,
  useSocketConnect,
  useSSID,
  useSuspendedUser,
  useUnverifiedUser,
  useWindowPurpose
} from '../../hooks';
import { DisconnectedPopup } from '../DisconnectedPopup';
import { FixedButtons } from '../FixedButtons';
import { ErrorPage as DefaultErrorPage } from '../Page/ErrorPage';
import { usePaySenseTransactionHandler } from './usePaySenseTransactionHandler';

declare global {
  interface Window {
    logAction: (
      actionName: string,
      attributes?: Record<string, unknown>
    ) => void;
  }
}

const ContentForUser = ({
  FALLBACK_SITE_SETTINGS
}: {
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
}) => {
  const isLoggedIn = useIsLoggedIn();
  const { id: userId, title: sex } = useUserStore(['id', 'title']);

  useSetBodyTag(sex);
  useBalanceBullet();
  useCryptoRates();
  useTransactionUpdatedEvent();
  useGetPaymentsConfigSW();
  useConfigureWallets();

  useSessionDurationNotice();
  useRealityCheck();
  useSessionExpireCheck();
  useSuspendedUser();
  useAddictedUser();
  useUnverifiedUser();
  useVerificationStatusNotification();
  useUnverifiedEmail();
  useStatusesUpdate();
  useGA(userId, isLoggedIn);
  useAmplitudeInit();
  useSmarticoWidget();
  usePaySenseTransactionHandler();
  useLimitsExceeded();

  const bulletDepositAnalyticsEnabled =
    FALLBACK_SITE_SETTINGS?.siteConfig?.bulletDepositAnalytics;
  useDepositAnalytics(bulletDepositAnalyticsEnabled);

  useGetMessages();

  useRedirectAction(REDIRECT_ACTIONS.APPLY);

  useShowAfterLoginJPNotifications();

  useMandatoryDepositLimit();

  return <NotificationCenterInit />;
};

const ContentForAll = () => {
  const { postConversionType } = useOtherSettings();
  const feTests = useFETestsSettings();
  const { pathname } = useLocation();
  const { userInfoLoaded } = useUserInfoLoaded();
  const userId = useUserStore('id');

  useInitSnippets();
  useWindowPurpose();

  useSupportChat();
  useWebim();

  useUserBonusModel();
  useInitTelegramApp();
  useSSID();
  useWidget();
  useAutoOpenSupport();

  usePostResizeListener(document.getElementById('root'));
  useNativeApp();

  useAffiliateLink();

  useRedirectAction(REDIRECT_ACTIONS.SET);

  useBackUp();

  useExposeBetslipApi();

  useInitAmplitude();

  useInitCookieBot(userInfoLoaded);

  useAddDataToWindow();

  useSmarticoActions();

  useInitAnalytics({ userInfoLoaded, userId });

  usePageView({ userInfoLoaded, userId, pathname });

  useLogWindowOptimove();

  useGenerateABTestDeviceId();
  useInitFETests(feTests);
  useInitABSegments();
  useInitABTests();

  useAutoOpenAuth();

  useEffect(() => {
    if (!IS_SERVER_RENDER) {
      const div = document.createElement('div');
      div.classList.add('SUCCESS_RENDERED');
      div.classList.add(`IS_PRERENDER_${IS_PRERENDER}`);
      document.body.appendChild(div);
    }
  }, []);

  useEffect(() => {
    if (!IS_SERVER_RENDER) {
      window.logAction = logAction;
      logPostConversionTracking(LOG_ACTIONS.POST_SESSION, postConversionType);
    }
  }, []);

  return <SupportChatPicker />;
};

export const Content = ({
  children,
  FALLBACK_SITE_SETTINGS,
  isDevEnvironment
}: {
  children: ReactNode;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
  isDevEnvironment: boolean;
}) => {
  const { t } = useI18n();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const { optimove = {}, page404Config } = useOtherSettings();
  const page404Type = page404Config?.errorCode500;
  const { isFixedWebInboxButton } = optimove;

  const { ErrorPage = DefaultErrorPage } = useThemeComponents();

  const { isFatalError, isDisconnected, isConnected, setIsDisconnected } =
    useSocketConnect();

  const isSiteSettingsReady = useGetSiteSettings(
    FALLBACK_SITE_SETTINGS,
    isDevEnvironment
  );

  const isTranslationsInitialized = useI18nStore('isTranslationsInitialized');

  useUpdateTimeZone();
  usePWBBonusesNotifications(isSiteSettingsReady);
  useGetUserData({ isSocketConnected: isConnected });
  useInitLanguage(isSiteSettingsReady);
  useRates();
  useCryptoRates();
  useLinkSlash(isSiteSettingsReady && isTranslationsInitialized);
  useUserOptionsSubscribe();

  useUpdateDeviceStore();

  if (isFatalError) {
    return (
      <ErrorPage
        errorCode="500"
        image={page404Type?.images}
        text={t(page404Type?.text) || "Technical issues... we'll be back soon!"}
      />
    );
  }

  if (!isSiteSettingsReady || !isTranslationsInitialized) {
    return null;
  }

  if (userInfoLoaded && !isLoggedIn && getCookie(COOKIES_KEYS.LOG_ON)) {
    removeCookie(COOKIES_KEYS.LOG_ON);
  }

  return (
    <>
      <ContentForAll />
      {isLoggedIn && !IS_WIDGET && (
        <ContentForUser FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS} />
      )}
      {children}
      {isDisconnected && !IS_ANONYMOUS_MODE && (
        <DisconnectedPopup setIsDisconnected={setIsDisconnected} />
      )}
      <FixedButtons isFixedWebInboxButton={isFixedWebInboxButton} />
    </>
  );
};
