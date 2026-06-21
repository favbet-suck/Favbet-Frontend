import { useCallback, useEffect } from 'react';
import ResizeObserver from 'resize-observer-polyfill';
import { IS_WIDGET, POST_MESSAGE_TYPES } from '../../constants';
import { useWidgetStore, widgetActions } from '../../store';
import { usePostMessage } from '../usePostMessage';

const { CONTENT_HEIGHT } = POST_MESSAGE_TYPES;
const { SET_CONTENT_HEIGHT } = widgetActions;

export const useWidgetResizeObserver = (element: HTMLElement | null): void => {
  const { postMessage } = usePostMessage();
  const widgetInnerHeight = useWidgetStore('widgetInnerHeight');

  const resizeObserver = new ResizeObserver((entries) => {
    const rect = entries[0].contentRect;
    const height =
      rect.height < (widgetInnerHeight || 0)
        ? widgetInnerHeight || 0
        : rect.height;
    SET_CONTENT_HEIGHT(height);
    postMessage(CONTENT_HEIGHT, height);
  });

  const startObserving = useCallback((el: HTMLElement) => {
    resizeObserver.observe(el);
  }, []);

  useEffect(() => {
    if (IS_WIDGET && element) {
      startObserving(element);
      return () => {
        resizeObserver.unobserve(element);
      };
    }

    return () => {};
  }, [element]);
};
