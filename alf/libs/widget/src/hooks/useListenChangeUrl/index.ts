import { useEffect } from 'react';
import { useLocation } from 'react-router';
import {
  removeLangFromPathname,
  removeParamsFromQuery
} from '@namespace/helpers';
import { IS_WIDGET, POST_MESSAGE_TYPES } from '../../constants';
import { useWidgetStore } from '../../store';
import { usePostMessage } from '../usePostMessage';

export const useListenChangeUrl = (): void => {
  const { postMessage } = usePostMessage();
  const isBetHistoryPage = useWidgetStore('isBetHistoryPage');
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (IS_WIDGET && !isBetHistoryPage) {
      postMessage(
        POST_MESSAGE_TYPES.URL_CHANGED,
        `${removeLangFromPathname(pathname)}${removeParamsFromQuery(search, [
          'widget'
        ])}`
      );
    }
  }, [pathname, search, IS_WIDGET, isBetHistoryPage]);

  useEffect(() => {
    if (IS_WIDGET && !isBetHistoryPage) {
      postMessage(POST_MESSAGE_TYPES.PATHNAME_CHANGED, '');
    }
  }, [pathname, IS_WIDGET, isBetHistoryPage]);
};
