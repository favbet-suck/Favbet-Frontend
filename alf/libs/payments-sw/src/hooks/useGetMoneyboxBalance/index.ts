import { useCallback } from 'react';
import { paymentsActions } from '../../store';

const { GET_MONEYBOX_BALANCE } = paymentsActions;

export const useGetMoneyboxBalance = () => {
  const getMoneyboxBalance = useCallback(() => {
    GET_MONEYBOX_BALANCE();
  }, []);

  return {
    getMoneyboxBalance
  };
};
