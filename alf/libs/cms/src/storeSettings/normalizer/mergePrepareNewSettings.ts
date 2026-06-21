import { flatten, isEmpty, isNil, mergeDeepLeft, mergeDeepRight } from 'ramda';
import { REQUIRED_SITE_CONFIG_SETTINGS } from '../../constants';
import type { SiteSettings } from '../types';

export const mergePrepareNewSettings = (
  defaultSettings: SiteSettings,
  newSettings: SiteSettings
): SiteSettings => {
  const {
    footer,
    footerMobile,
    componentsMobile,
    header,
    userMenu = [],
    userSegments,
    siteConfig,
    otherSettings,
    supportSettings,
    mobileAppBanner,
    mobileNavigation,
    sports,
    gameTypes,
    menuTags,
    promoTags,
    gamesServices,
    gameTags
  } = newSettings;
  const {
    siteConfig: defaultSiteConfig,
    otherSettings: defaultOtherSettings,
    supportSettings: defaultSupportSettings
  } = defaultSettings;
  const { components: footerComponents = [] } = footer || {};
  const { guestMode = [], userMode = [] } = header || {};

  return {
    ...mergeDeepLeft(defaultSettings, newSettings),
    siteConfig: mergeDeepRight(
      { ...REQUIRED_SITE_CONFIG_SETTINGS, ...defaultSiteConfig },
      siteConfig
    ),
    otherSettings: mergeDeepRight(defaultOtherSettings, otherSettings),
    sports: mergeDeepRight(defaultSettings.sports, sports),
    generalRoutes: {
      ...defaultSettings.generalRoutes,
      ...newSettings.generalRoutes
    },
    footer: isEmpty(flatten(footerComponents))
      ? { ...defaultSettings.footer }
      : { ...footer },
    footerMobile: isEmpty(flatten(footerComponents))
      ? { ...defaultSettings.footerMobile }
      : { ...footerMobile },
    componentsMobile: isEmpty(flatten(footerComponents))
      ? { ...defaultSettings.componentsMobile }
      : { ...componentsMobile },
    header:
      isEmpty(flatten(guestMode)) && isEmpty(flatten(userMode))
        ? { ...defaultSettings.header }
        : { ...header },
    userMenu: isEmpty(userMenu)
      ? [...(defaultSettings.userMenu || [])]
      : [...userMenu],
    userSegments:
      isNil(userSegments) || isEmpty(userSegments)
        ? defaultSettings.userSegments
        : userSegments,
    supportSettings: mergeDeepRight(defaultSupportSettings, supportSettings),
    mobileAppBanner:
      isNil(mobileAppBanner) || isEmpty(mobileAppBanner)
        ? defaultSettings.mobileAppBanner
        : mobileAppBanner,
    mobileNavigation:
      isNil(mobileNavigation) || isEmpty(mobileNavigation)
        ? defaultSettings.mobileNavigation
        : mobileNavigation,
    gameTypes:
      isNil(gameTypes) || isEmpty(gameTypes)
        ? defaultSettings.gameTypes
        : gameTypes,
    menuTags:
      isNil(menuTags) || isEmpty(menuTags)
        ? defaultSettings.menuTags
        : menuTags,
    promoTags:
      isNil(promoTags) || isEmpty(promoTags)
        ? defaultSettings.promoTags
        : promoTags,
    gamesServices:
      isNil(gamesServices) || isEmpty(gamesServices)
        ? defaultSettings.gamesServices
        : gamesServices,
    gameTags:
      isNil(gameTags) || isEmpty(gameTags)
        ? defaultSettings?.gameTags || []
        : gameTags
  };
};
