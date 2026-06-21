import { useCallback } from 'react';
import { appInIframe } from '@namespace/helpers';
import { CLIENT_TYPES, IS_WIDGET, PostMessageType } from '../../constants';
import { useWidgetStore } from '../../store';

type UsePostMessageReturn = {
  postMessage: (
    event: PostMessageType,
    data?: string | number | Record<string, number | null>
  ) => void;
};

export const usePostMessage = (): UsePostMessageReturn => {
  const { parentUrl, isBetHistoryPage } = useWidgetStore([
    'parentUrl',
    'isBetHistoryPage'
  ]);

  const postMessage = useCallback(
    (
      event: PostMessageType,
      data: string | number | Record<string, number | null> = ''
    ) => {
      if (IS_WIDGET && appInIframe()) {
        if (window.parent) {
          window.parent.postMessage(
            {
              event,
              data,
              client: isBetHistoryPage
                ? CLIENT_TYPES.BET_HISTORY_WIDGET
                : CLIENT_TYPES.WIDGET
            },
            parentUrl || '*'
          );
        } else {
          console.error('no parent in window');
        }
      }
    },
    [parentUrl, isBetHistoryPage]
  );

  return { postMessage };
};
