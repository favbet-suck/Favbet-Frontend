import { useEffect } from 'react';
import { camelizeKeys } from 'humps';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { userActions } from '../../store';

const { UPDATE_USER_OPTIONS } = userActions;

export const useUserOptionsSubscribe = () => {
  useEffect(() => {
    socketSubscribe({
      name: 'get_user_options',
      types: ['user_options_changed'],
      callback: ({ data }) => {
        const normalizedData = camelizeKeys(data);

        UPDATE_USER_OPTIONS(normalizedData);
      }
    });

    return () =>
      socketUnsubscribe({
        name: 'get_user_options'
      });
  }, []);
};
