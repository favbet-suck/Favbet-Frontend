import { RefObject, useEffect } from 'react';
import { useNativeAppStore } from '@namespace/native-app/src/store/store';
import { useNavigate } from '@namespace/router';
import { getALinkFromTarget, getInternalLinkHref } from './utils';

// We strongly assume containerRef.current is never changed during re-render.
export const useInternalLinkNavigation = (
  containerRef: RefObject<HTMLElement | null>
) => {
  const {
    isNativeApp,
    nativeAppConfig: { delegateRouting }
  } = useNativeAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isNativeApp && !delegateRouting) {
      return;
    }

    const container = containerRef?.current;

    if (!container) {
      return;
    }

    const onLinkClick = (e: Event) => {
      const { target } = e;
      if (
        !target ||
        !(target instanceof HTMLElement || target instanceof Element)
      ) {
        return;
      }

      const a = getALinkFromTarget(target, container);
      const href = getInternalLinkHref(a);
      if (href == null) {
        return;
      }

      e.preventDefault();
      navigate(href);
    };

    container.addEventListener('click', onLinkClick);

    // eslint-disable-next-line consistent-return
    return () => {
      container.removeEventListener('click', onLinkClick);
    };
  }, [containerRef, isNativeApp, navigate]);
};
