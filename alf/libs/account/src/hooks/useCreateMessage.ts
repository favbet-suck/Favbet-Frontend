import { useCallback } from 'react';
import { useUserStore } from '@namespace/user/src/store';
import { mailBoxActions } from '../store/mailBox';

export const useCreateMessage = () => {
  const userId = useUserStore('id');
  const { CREATE_MESSAGE } = mailBoxActions;
  return useCallback(
    async (message: string, subject: string) => {
      await CREATE_MESSAGE(userId, message, subject);
    },
    [userId]
  );
};
