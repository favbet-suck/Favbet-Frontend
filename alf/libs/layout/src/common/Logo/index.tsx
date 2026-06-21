import { ReactElement, SyntheticEvent, useContext } from 'react';
import { useLocation } from 'react-router';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  PageContext,
  SiteSettingsContext,
  useConfig,
  useGeneralRoutes
} from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useIsNavMenuVisible } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { HEADER_COLOR_SCHEME } from '../../constants';
import LogoComponent from './common/LogoComponent';

import styles from './index.module.css';

type LogoProps = {
  id: string;
  imgClassName?: string;
  className?: string;
  isProfileMenu?: boolean;
  'data-role'?: string;
  isAuthInModal?: boolean;
  onClick?: () => void;
  customMobileLogo?: string;
};

export const Logo = ({
  id,
  imgClassName = '',
  className = '',
  isProfileMenu = false,
  'data-role': dataRole,
  isAuthInModal = false,
  onClick,
  customMobileLogo = ''
}: LogoProps): ReactElement => {
  const { config } = useConfig(id);
  const {
    home = '',
    lobby = '',
    logoLinkForUserWithNavMenu = ''
  } = useGeneralRoutes();
  const isNavMenuVisible = useIsNavMenuVisible();
  const isLoggedIn = useIsLoggedIn();
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);

  const {
    page = {}
  }: {
    page?: {
      pageConfig?: {
        headerColorScheme?: string;
      };
    };
  } = useContext(PageContext); // TODO: remove types once they'll be added to the store
  const { pageConfig = {} } = page;
  const { headerColorScheme } = pageConfig;
  const { isDarkModeEnabled } = useColorScheme();
  const { pathname } = useLocation();

  const {
    siteLogo = '',
    siteLogoSecondary = '/images/logo/logoSecondary.svg',
    logoSmall,
    logoSmallSecondary = '/images/logo/logoSmallSecondary.svg',
    darkSiteLogo = '',
    darkSiteLogoSecondary = '',
    darkLogoSmall = '',
    darkLogoSmallSecondary = ''
  } = !isEmpty(config) ? config : settings?.siteConfig;

  const { basicLogo, secondaryLogo, basicLogoSmall, secondaryLogoSmall } = {
    basicLogo: siteLogo,
    secondaryLogo: siteLogoSecondary,
    basicLogoSmall: logoSmall,
    secondaryLogoSmall: logoSmallSecondary
  };

  const {
    basicLogoDark,
    secondaryLogoDark,
    basicLogoSmallDark,
    secondaryLogoSmallDark
  } = {
    basicLogoDark: darkSiteLogo || siteLogo,
    secondaryLogoDark: darkSiteLogoSecondary || siteLogo,
    basicLogoSmallDark: darkLogoSmall || logoSmall,
    secondaryLogoSmallDark: darkLogoSmallSecondary || logoSmall
  };

  const IS_SECONDARY_COLOR_SCHEME =
    !isProfileMenu &&
    !isAuthInModal &&
    headerColorScheme === HEADER_COLOR_SCHEME.SECONDARY;

  const classes = [
    imgClassName,
    headerColorScheme,
    styles[
      IS_SECONDARY_COLOR_SCHEME
        ? HEADER_COLOR_SCHEME.SECONDARY
        : HEADER_COLOR_SCHEME.PRIMARY
    ]
  ];
  const mobileMedia = '(max-width: 479px)';
  const desktopMedia = '(min-width: 480px)';

  const targetLink = (() => {
    if (!isLoggedIn) {
      return lobby;
    }
    if (isNavMenuVisible) {
      return logoLinkForUserWithNavMenu;
    }
    return home;
  })();

  const handleClick = (e: SyntheticEvent) => {
    logAction(LOG_ACTIONS.LOGO_HEADER_CLICK);

    if (pathname === targetLink) {
      e.preventDefault();

      scrollTo({ behavior: 'smooth' });
    }

    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <LocalizedLink
      onClick={handleClick}
      to={targetLink}
      className={`${styles.container} ${className}`}
      data-role={dataRole}
    >
      {(!isDarkModeEnabled || window.IS_SSR) && (
        <>
          <LogoComponent
            src={
              customMobileLogo ||
              (IS_SECONDARY_COLOR_SCHEME ? secondaryLogoSmall : basicLogoSmall)
            }
            media={mobileMedia}
            className={clsx(styles.imgClassName, styles.logoMobile, ...classes)}
          />
          <LogoComponent
            src={IS_SECONDARY_COLOR_SCHEME ? secondaryLogo : basicLogo}
            media={desktopMedia}
            className={clsx(
              styles.imgClassName,
              styles.logoDesktop,
              ...classes
            )}
          />
        </>
      )}
      {(isDarkModeEnabled || window.IS_SSR) && (
        <>
          <LogoComponent
            src={
              customMobileLogo ||
              (IS_SECONDARY_COLOR_SCHEME
                ? secondaryLogoSmallDark
                : basicLogoSmallDark)
            }
            media={mobileMedia}
            className={clsx(
              styles.imgDarkClassName,
              styles.logoMobile,
              ...classes
            )}
          />
          <LogoComponent
            src={IS_SECONDARY_COLOR_SCHEME ? secondaryLogoDark : basicLogoDark}
            media={desktopMedia}
            className={clsx(
              styles.imgDarkClassName,
              styles.logoDesktop,
              ...classes
            )}
          />
        </>
      )}
    </LocalizedLink>
  );
};
