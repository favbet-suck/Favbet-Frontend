import { useEffect } from 'react';
import { FormFactor } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';

type UseScrollToTopProps = {
  pageType: FormFactor;
  pathname: string;
  isDisablePageAutoScroll: boolean;
};

export const useScrollToTop = ({
  pageType,
  pathname,
  isDisablePageAutoScroll = false
}: UseScrollToTopProps): void => {
  useEffect(() => {
    if (!isDisablePageAutoScroll && !window.location.hash) {
      scrollTo({ timeout: 200, behavior: 'instant' });
    }
  }, [pathname, pageType, isDisablePageAutoScroll]);
};
