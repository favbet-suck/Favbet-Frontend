import {
  ComponentType,
  Fragment,
  memo,
  ReactNode,
  useContext,
  useEffect,
  useMemo
} from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { NotificationPopup } from '@namespace/account';
import { GoogleOneTapPrompt } from '@namespace/auth';
import { useBetslipStore } from '@namespace/betslip/src/store';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  PageContext,
  useCookieManagementEnabled,
  useGeneralRoutes,
  useOtherSettings,
  useSiteSettings
} from '@namespace/cms';
import {
  Loader,
  useIsNavMenuVisible,
  useNavMenuVisible
} from '@namespace/common';
import { InitAnalytics } from '@namespace/cookie-management';
import { useDeviceStore } from '@namespace/device';
import {
  IS_SERVER_RENDER,
  POPUP_HALF_SCREEN,
  POPUP_TYPES,
  setRootClassName,
  useIsMounted
} from '@namespace/helpers';
import appInIframe from '@namespace/helpers/src/utils/appInIframe';
import { LocalizedRedirect, useI18n, useLocation } from '@namespace/i18n';
import { LiteModePopup } from '@namespace/lite-mode';
import { useMobileAppBanner, useNativeAppStore } from '@namespace/native-app';
import { PWA } from '@namespace/native-app/src/components/PWA';
import { Notifications, Toast } from '@namespace/notifications';
import { useMatchPath, useSearchParams } from '@namespace/router';
import {
  ELEMENT_NAMES,
  getPartnerComponent,
  useThemeComponents
} from '@namespace/themes';
import { USER_GROUP_TYPES } from '@namespace/user';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { ModalWrapper as WheelModalWrapper } from '@namespace/wheel-of-fortune';
import { IS_WIDGET } from '@namespace/widget';
import { CustomHeadAssets } from '../../common/CustomHeadAssets';
import { SeoSnippet } from '../../common/SeoSnippet';
import { HEADER_COLOR_SCHEME } from '../../constants';
import {
  usePageBackground,
  usePageShouldBeHydrate,
  useScrollToTop
} from '../../hooks';
import useDetectKeyboardOpen from '../../utils/useDetectKeyboardOpen';
import DefaultUserNotification from '../DefaultUserNotification';
import { HeaderLinks } from '../HeaderLinks';
import { HeaderScripts } from '../HeaderScripts';
import { LeaveDepositConfirmPopup } from '../LeaveDepositConfirmPopup';
import { OnboardingPopup } from '../OnboardingPopup';
import { ScrollToTopButton } from '../ScrollToTopButton';
import { LAYOUT_TYPES } from './Layout/layoutMap';
import getPageSeoTemplate from './utils/getPageSeoTemplate';
import { ErrorPage as DefaultErrorPage } from './ErrorPage';

import styles from './index.module.css';

const headerColorSchemeClasses = {
  [HEADER_COLOR_SCHEME.SECONDARY]: 'headerColorSchemeSecondary'
};

type ContainerProps = {
  children?: ReactNode;
  pageWrapperClassName?: string;
  pageContainerClassName?: string;
  headerWrapperClassName?: string;
  seoSnippetClassName?: string;
};

type SeoTemplate = {
  canonicalTag: string[];
  metaDescription: string;
  pageTitle: string;
  pageUrl: string;
  robots: string;
  snippetId: string;
};

type SeoConfig = {
  canonicalTag: string[];
  metaDescription: string;
  pageTitle: string;
  snippetId: string;
};

type PageConfigData = {
  isFooterVisible: boolean;
  isHeaderVisible: boolean;
  isNavMenuVisible: boolean;
  headerColorScheme: string;
  seoSnippetId?: string;
  userSegments: string[];
  isDisablePageAutoScroll?: boolean;
};

type Page = {
  seoTemplates: SeoTemplate[];
  wrappers: Record<string, ComponentType<unknown>>;
  components: Record<string, unknown>;
  layout: {
    type: string;
    columns: string[][];
  };
  pagePath: string;
  pageConfig: PageConfigData;
};

type PageConfig = {
  page: Page;
  seoConfig: SeoConfig;
};

const AfterRegistrationPopup = getPartnerComponent(
  () => null,
  ELEMENT_NAMES.AFTER_REGISTRATION_POPUP
);

const ErrorPage = getPartnerComponent(
  DefaultErrorPage,
  ELEMENT_NAMES.ERROR_PAGE
);

const Container = ({
  children,
  pageWrapperClassName = '',
  pageContainerClassName = '',
  headerWrapperClassName = '',
  seoSnippetClassName = ''
}: ContainerProps) => {
  const { popup } = useSearchParams();
  const { isDesktop } = useDeviceStore();
  const { pathname } = useLocation();
  const { gameLauncher } = useGeneralRoutes();
  const { t } = useI18n();
  const { page, seoConfig } = useContext<PageConfig>(PageContext);
  const { seoTemplates = [] } = page;

  const pageSeoTemplate = useMemo(
    () => getPageSeoTemplate(seoTemplates, pathname),
    [seoTemplates, pathname]
  );

  const { isOpen: isBetSlipOpen = false, fastBet } = useBetslipStore([
    'isOpen',
    'fastBet'
  ]);
  useNavMenuVisible();
  const isMounted = useIsMounted();

  const {
    isNativeApp,
    nativeAppConfig: { headerVisibility, footerVisibility, popupVisibility }
  } = useNativeAppStore();
  const {
    pageConfig,
    wrappers = {},
    components = {},
    layout,
    pagePath = ''
  } = page;
  const {
    isHeaderVisible = true,
    isFooterVisible = true,
    seoSnippetId: pageConfigSnippetId = null,
    headerColorScheme
  } = pageConfig || {};
  const pageShouldBeHydrate = usePageShouldBeHydrate();

  const { type } = layout || {};
  const isCustomFooter =
    type === LAYOUT_TYPES.THREE_COLUMN_FULL_HD_SMALL_FOOTER ||
    (type === LAYOUT_TYPES.TWO_COLUMN_30_70_FULL_HD &&
      import.meta.env.REACT_APP_TWO_COLUMN_CUSTOM_FOOTER);
  const headerVisible = isNativeApp ? headerVisibility : isHeaderVisible;
  const footerVisible = isNativeApp ? footerVisibility : isFooterVisible;
  const navMenuVisible = useIsNavMenuVisible();
  const {
    showBackToTopButton,
    isNotificationCenterEnabled = false,
    isSeoSnippetHiddenOnMobileGameLaunch = false,
    page404Config,
    liteModeConfig = {},
    fullScreenLeftMenu = {}
  } = useOtherSettings();
  const { liteModeEnabled = false } = liteModeConfig;
  const page404Type = page404Config?.global;
  const { isShowFullScreenLeftMenu = false } = fullScreenLeftMenu;

  const isShowFloatingScrollToTopButton = !isEmpty(
    useMatchPath(showBackToTopButton, {
      isReturnFullMatch: true
    })
  );
  const isShowFullScreenPopup = Object.values(POPUP_TYPES)?.includes(popup);
  const isShowHalfScreenPopup =
    Object.values(POPUP_HALF_SCREEN)?.includes(popup);

  const { snippetId: seoSnippetId } = seoConfig || {};
  const snippetId =
    seoSnippetId || pageConfigSnippetId || pageSeoTemplate?.snippetId;

  const {
    [COMPONENTS_TYPES.MOBILE_APP_BANNER]: MobileAppBanner,
    [COMPONENTS_TYPES.HEADER]: Header,
    [COMPONENTS_TYPES.FOOTER]: Footer,
    [COMPONENTS_TYPES.BOTTOM_NAVIGATION_MENU]: BottomNavigationMenu,
    [COMPONENTS_TYPES.FULL_SCREEN_POPUP]: FullScreenPopup,
    [COMPONENTS_TYPES.MOBILE_POPUP_MENU]: MobilePopupMenu = Fragment,
    [COMPONENTS_TYPES.COOKIE_MANAGEMENT]: CookieManagementComponent
  } = useContext<Record<string, ComponentType<Record<string, unknown>>>>(
    PageComponentsContext
  );
  const cookieManagementEnabled = useCookieManagementEnabled();

  const { home } = useGeneralRoutes();

  const { isShowMobileAppBanner, slide } = useMobileAppBanner();
  const { siteConfig, routesAsModalOnly } = useSiteSettings();
  const { support404page = true } = siteConfig;

  const { FullScreenLeftMenu = null } = useThemeComponents();

  const ifPageExist =
    Boolean(Object.keys(components).length) &&
    Boolean(Object.keys(page).length);

  const isSeoSnippetHidden =
    pagePath.includes(gameLauncher) &&
    !isDesktop &&
    isSeoSnippetHiddenOnMobileGameLaunch;

  usePageBackground();
  const inIframe = appInIframe() && IS_WIDGET;
  const isKeyboardOpen = useDetectKeyboardOpen();

  const isCurrentPageShouldBeModalOnly = useMemo(
    () => routesAsModalOnly?.includes(pathname.replace(/\/$/, '')),
    [routesAsModalOnly, pathname]
  );
  const IS_404_PAGE = !ifPageExist && support404page;
  const showBottomNavigationMenu =
    navMenuVisible && (!isBetSlipOpen || (isBetSlipOpen && fastBet));

  useEffect(() => {
    setRootClassName(['no-header'], !headerVisible);
  }, [headerVisible]);

  return (
    <Box>
      {FullScreenLeftMenu &&
        isShowFullScreenLeftMenu &&
        isDesktop &&
        isHeaderVisible && <FullScreenLeftMenu />}
      <Box
        direction="column"
        id="wrapper-page-id"
        align="center"
        className={clsx([
          styles.container,
          inIframe ? styles.widgetPageContainer : styles.pageContainer,
          isNativeApp && styles.nativeApp,
          isKeyboardOpen && styles.keyboardOpen,
          navMenuVisible &&
            (!isBetSlipOpen || (isBetSlipOpen && fastBet && !isKeyboardOpen)) &&
            styles.navMenu,
          pageContainerClassName,
          isShowFullScreenLeftMenu &&
            isDesktop &&
            isHeaderVisible &&
            styles.pageContainerWithLeftMenu
        ])}
      >
        <HeaderScripts />
        <InitAnalytics />
        {popupVisibility && !isNotificationCenterEnabled && (
          <NotificationPopup isHeaderVisible={isHeaderVisible} />
        )}
        {popupVisibility && <Notifications />}
        {popupVisibility && <Toast />}

        {!isDesktop &&
          isShowFullScreenPopup &&
          (!window.IS_SSR || (window.IS_SSR && isMounted)) && (
            <FullScreenPopup />
          )}
        {!isDesktop &&
          isShowHalfScreenPopup &&
          (!window.IS_SSR || (window.IS_SSR && isMounted)) && (
            <MobilePopupMenu />
          )}
        <Box
          data-role="c-headerWrapper"
          direction="column"
          className={clsx([
            styles.headerWrapper,
            headerColorScheme
              ? headerColorSchemeClasses[
                  headerColorScheme as keyof typeof headerColorSchemeClasses
                ]
              : undefined,
            !headerVisible && styles.hideComponent,
            headerWrapperClassName
          ])}
        >
          {isMounted && isShowMobileAppBanner && (
            <MobileAppBanner slide={slide} />
          )}
          <Header />
        </Box>
        {isMounted ||
        (!isMounted && (pageShouldBeHydrate || IS_404_PAGE)) ||
        (IS_SERVER_RENDER && (pageShouldBeHydrate || IS_404_PAGE)) ? (
          <Box
            justify="center"
            flex="1 0 auto"
            className={`${
              inIframe ? styles.widgetPageWrapper : styles.pageWrapper
            } ${pageWrapperClassName}`}
          >
            {ifPageExist && !isCurrentPageShouldBeModalOnly && (
              <>
                {Object.entries(wrappers).map(([wrapperType, Wrapper]) => (
                  <Wrapper key={wrapperType} />
                ))}
                {children}
              </>
            )}
            {(!ifPageExist || isCurrentPageShouldBeModalOnly) &&
              (support404page ? (
                <ErrorPage
                  errorCode={404}
                  image={page404Type?.images}
                  text={t(page404Type?.text) || t('404page.pageNotFound')}
                  link={page404Type?.buttonLink || home}
                  buttonText={t(page404Type?.buttonText) || t('404page.home')}
                />
              ) : (
                <LocalizedRedirect to="/" />
              ))}
          </Box>
        ) : (
          <Box align="center" justify="center" className={styles.pageWrapper}>
            <Loader />
          </Box>
        )}
        {snippetId && ifPageExist && !isCustomFooter && !isSeoSnippetHidden && (
          <SeoSnippet
            className={clsx(styles.seoSnippet, seoSnippetClassName)}
            snippetId={snippetId}
          />
        )}
        {footerVisible && (
          <Box className={styles.footer} data-role="page-footer-wrapper">
            {isMounted ? <Footer /> : null}
          </Box>
        )}
        {isShowFloatingScrollToTopButton && <ScrollToTopButton />}
        {showBottomNavigationMenu && <BottomNavigationMenu />}
        <LeaveDepositConfirmPopup />
        <WheelModalWrapper />
        <PWA />
        <OnboardingPopup />
        <AfterRegistrationPopup />
        <GoogleOneTapPrompt />
        {liteModeEnabled && <LiteModePopup />}
        {cookieManagementEnabled && CookieManagementComponent && (
          <CookieManagementComponent />
        )}
      </Box>
    </Box>
  );
};

const Wrapper = (props: ContainerProps) => {
  const { pageType } = useDeviceStore();
  const { page } = useContext<PageConfig>(PageContext);
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { pageConfig } = page || {};
  const { userSegments = [] } = pageConfig || {};

  const isValidPage = page !== null;
  const isProtectedPage =
    !isLoggedIn && userSegments.includes(USER_GROUP_TYPES.USER);
  const isPageShouldBeRendered = userInfoLoaded
    ? isValidPage && !isProtectedPage
    : isValidPage;

  // isDisablePageAutoScroll setting doesn't exist in CMS as of now so had to add another one in otherSettings
  const { routesWithDisabledAutoScroll = [] } = useOtherSettings();

  const { isDisablePageAutoScroll } = pageConfig || {};
  const { pathname } = useLocation();

  const isMatchWithDisabledAutoScrollRoutes = !isEmpty(
    useMatchPath(routesWithDisabledAutoScroll, { isReturnFullMatch: true })
  );

  const actualIsDisablePageAutoScroll =
    isDisablePageAutoScroll || isMatchWithDisabledAutoScrollRoutes;

  useEffect(() => {
    if (isValidPage) {
      try {
        document.getElementById('rootLoader')?.classList.add('loaderHidden');
      } catch (e) {
        console.warn(e);
      }
    }
  }, [isValidPage]);

  useEffect(() => {
    if (
      isValidPage &&
      userInfoLoaded &&
      import.meta.env.PRERENDER_STATUS_CODE_HANDLING_ENABLED === 'true'
    ) {
      try {
        document.querySelector('meta[name="prerender-status-code"]')?.remove();
        document.querySelector('meta[name="prerender-header"]')?.remove();
      } catch (e) {
        console.warn(e);
      }
    }
  }, [isValidPage, userInfoLoaded]);

  useScrollToTop({
    pageType,
    pathname,
    isDisablePageAutoScroll: actualIsDisablePageAutoScroll
  });

  return (
    <>
      <HeaderLinks />
      <CustomHeadAssets />
      {isPageShouldBeRendered ? (
        <>
          <Container {...props} />
          <DefaultUserNotification />
        </>
      ) : null}
    </>
  );
};

export default memo(Wrapper, () => true);
