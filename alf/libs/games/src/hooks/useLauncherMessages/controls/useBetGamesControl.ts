import { RefObject, useCallback, useEffect } from 'react';
import { BOTTOM_NAV_MENU_HEIGHT, HEADER_HEIGHT } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { CasinoTypeUnion } from '../../../types';
import { IframeControlsCallbacks } from '../types';
import { parseEventData } from '../utils';

export const useBetGamesControl = (
  frame: RefObject<HTMLIFrameElement | null>,
  casinoType?: CasinoTypeUnion
) => {
  const scrollSubscribe = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      JSON.stringify({
        type: 'onScroll',
        payload: {
          height: window.innerHeight,
          scrollY: window.scrollY,
          iFrameTopOffset: frame?.current?.offsetTop
        }
      }),
      '*'
    );
  }, [frame]);

  useEffect(() => {
    return () => {
      window.removeEventListener('scroll', scrollSubscribe);
    };
  }, [scrollSubscribe]);

  return useCallback(
    (event: MessageEvent, callbacks: IframeControlsCallbacks) => {
      const { setHeightHandler } = callbacks;
      const eventData = parseEventData(event.data);
      const { payload, type, data } = eventData;

      // === betgames basic integration ===
      if (data?.height) {
        if (casinoType) {
          return;
        }
        setHeightHandler?.(data.height);
        return;
      }

      // === betgames twain-sports integration ===
      if (type === 'newHeight' && payload?.height) {
        if (!casinoType) {
          setHeightHandler?.(payload.height);
        }
      } else if (type === 'getViewPort' && frame?.current) {
        event.source?.postMessage(
          JSON.stringify({
            type: 'getViewPort',
            payload: {
              width: window.innerWidth,
              height:
                window.innerHeight - HEADER_HEIGHT - BOTTOM_NAV_MENU_HEIGHT,
              iFrameTopOffset: frame?.current?.offsetTop,
              scrollY: window.scrollY
            }
          }),
          { targetOrigin: '*' }
        );
      } else if (type === 'scrollTo') {
        scrollTo({ top: payload?.scrollTo });
      } else if (type === 'iframeTop' && frame?.current) {
        const topOffset = Number(payload?.topOffset) || 0;
        scrollTo({
          top: topOffset + frame?.current?.offsetTop
        });
      } else if (type === 'subscribeScroll' && frame?.current) {
        window.addEventListener('scroll', scrollSubscribe);
      } else if (type === 'unsubscribeScroll') {
        window.removeEventListener('scroll', scrollSubscribe);
      }
    },
    [frame, scrollSubscribe]
  );
};
