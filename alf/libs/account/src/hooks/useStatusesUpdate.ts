import { useCallback, useEffect } from 'react';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { userActions } from '@namespace/user/src/store';

const { FETCH_USER_DATA, SET_ACCOUNT_STATUSES } = userActions;

export type StatusesEventPayload = {
  statuses: Record<string, string>;
};

const USER_STATUSES_CHANGED_EVENT = 'user_statuses_changed';

export const useStatusesUpdate = () => {
  const handleUserStatusesChange = useCallback(
    async ({ statuses }: StatusesEventPayload) => {
      await FETCH_USER_DATA();

      SET_ACCOUNT_STATUSES(statuses);
    },
    []
  );

  useEffect(() => {
    socketSubscribe({
      name: USER_STATUSES_CHANGED_EVENT,
      types: [USER_STATUSES_CHANGED_EVENT],
      callback: handleUserStatusesChange
    });

    return () => {
      socketUnsubscribe(USER_STATUSES_CHANGED_EVENT);
    };
  }, [handleUserStatusesChange]);
};
