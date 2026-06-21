import { useContext, useMemo } from 'react';
import { matchPath } from 'react-router';
import { map, pipe } from 'ramda';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';

interface Slide {
  userSegments?: string[];
  showOn?: 'allPages' | 'allPagesExcept' | 'specificPages';
  pageUrls?: { url: string }[];
}

interface UseMobileAppBannerReturn {
  slide: Slide;
  isShowMobileAppBanner: boolean;
}

interface SiteSettingsType {
  mobileAppBanner: {
    showMobileAppBanner: boolean;
    showOn?: 'all' | 'iOS' | 'notIOS';
    slides?: Slide[];
  };
}

type SiteSettingsContextType = [SiteSettingsType];

export const useMobileAppBanner = (): UseMobileAppBannerReturn => {
  const { pathname } = useLocation();
  const isMobileAppBannerDisabled = getCookie(
    COOKIES_KEYS.IS_MOBILE_APP_BANNER_DISABLED,
    false
  );
  const { isIOS } = useDeviceStore();
  const [settings] = useContext(SiteSettingsContext) as SiteSettingsContextType;
  const {
    mobileAppBanner: mobileAppBannerConfig = { showMobileAppBanner: false }
  } = settings || {};
  const {
    showMobileAppBanner,
    showOn: showOnPlatforms,
    slides = []
  } = mobileAppBannerConfig;

  const filterSegments = useUserSegmentsIncludes();

  const segmentedSlide = useMemo(() => {
    const filtered = slides.filter((slide) =>
      filterSegments(slide.userSegments || [])
    );
    return filtered[0] || {};
  }, [slides, filterSegments]);

  const { showOn: showOnPages, pageUrls = [] } = segmentedSlide;

  let isPathPassed: boolean;
  if (showOnPages === 'allPages') {
    isPathPassed = true;
  } else {
    const isPathMatched = pipe(
      map((obj: { url: string }) => obj.url),
      (urls: string[]) =>
        urls.some(
          (url) =>
            !!matchPath(
              {
                path: url,
                end: true
              },
              pathname
            )
        )
    )(pageUrls);

    isPathPassed =
      showOnPages === 'allPagesExcept' ? !isPathMatched : isPathMatched;
  }

  const isPlatformPassed =
    showOnPlatforms == null ||
    showOnPlatforms === 'all' ||
    (showOnPlatforms === 'iOS' && isIOS) ||
    (showOnPlatforms === 'notIOS' && !isIOS);

  return {
    slide: segmentedSlide,
    isShowMobileAppBanner:
      !!showMobileAppBanner &&
      isPathPassed &&
      isPlatformPassed &&
      !isMobileAppBannerDisabled
  };
};
