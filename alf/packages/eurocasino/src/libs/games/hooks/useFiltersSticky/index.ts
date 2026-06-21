import { RefObject, useCallback, useEffect, useState } from 'react';
import { throttle } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNativeAppStore } from '@namespace/native-app';

const useFiltersSticky = ({ ref }: { ref: RefObject<HTMLElement | null> }) => {
  const [sticky, setSticky] = useState(false);
  const { visibleMobileBanner } = useNativeAppStore();
  const { isDesktop } = useDeviceStore();
  const { isShowFSTextForAppDownloading = false } = useOtherSettings();
  const { language } = useI18n();
  const mobileAppBannerHeight = isShowFSTextForAppDownloading ? 90 : 60;
  const headerHeight = isDesktop ? 76 + 5 : 60; // 76 is --header-height, 5 is padding (seems better with this value)
  const siteTotalHeaderHeight = visibleMobileBanner
    ? mobileAppBannerHeight + headerHeight
    : headerHeight;

  const checkPosition = useCallback(
    throttle(() => {
      setTimeout(() => {
        if (!ref?.current) {
          return;
        }

        if (
          ref?.current?.getBoundingClientRect().top <= siteTotalHeaderHeight &&
          !sticky
        ) {
          setSticky(true);
        } else if (
          ref?.current?.getBoundingClientRect().top > siteTotalHeaderHeight &&
          sticky
        ) {
          setSticky(false);
        }
      }, 0); // need timeout because of Safari - position still sticky after open/close burger (but page scrolled up)
    }, 100),
    [sticky]
  );

  useEffect(() => {
    window.addEventListener('scroll', checkPosition);
    return () => window.removeEventListener('scroll', checkPosition);
  }, [checkPosition]);

  useEffect(() => setSticky(false), [language]);

  return [sticky, setSticky] as const;
};

export default useFiltersSticky;
