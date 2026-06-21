import { useCallback, useState } from 'react';
import { userActions, useUserStore } from '../../store';

const { UPDATE_PHONE } = userActions;

export const useUpdatePhoneNumber2 = () => {
  const [isFetching, setIsFetching] = useState(false);
  const userId = useUserStore('id');

  const updatePhone = useCallback(
    (phone) => {
      setIsFetching(true);
      return UPDATE_PHONE({ phone, userId }).finally(() =>
        setIsFetching(false)
      );
    },
    [userId]
  );

  const isPhoneDuplicateError = useCallback(
    (data) => data?.errorCode === 'accounting_error_300',
    []
  );

  return { isFetching, updatePhone, isPhoneDuplicateError };
};
