import { useCallback } from 'react';
import { updatePhone } from '../../api';
import { useUserStore } from '../../store';

export const useUpdatePhoneNumber = () => {
  const userId = useUserStore('id');

  return useCallback(
    async (phoneNumber) => {
      const response = await updatePhone(phoneNumber, userId);
      if (response) {
        return phoneNumber;
      }
      throw new Error('accounting_error_134');
    },
    [userId]
  );
};
