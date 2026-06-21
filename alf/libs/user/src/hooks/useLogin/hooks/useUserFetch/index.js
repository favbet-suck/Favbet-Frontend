import { useCallback } from 'react';
import { userActions } from '../../../../store';

const { FETCH_USER_DATA } = userActions;

export const useUserFetch = ({ onSuccess }) => {
  const handleFetch = useCallback(async () => {
    const newUser = await FETCH_USER_DATA();

    const { id: userId } = newUser;
    onSuccess({ userId });

    return newUser;
  }, [onSuccess]);

  return { fetch: handleFetch };
};
