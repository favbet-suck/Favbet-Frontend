import { useCallback } from 'react';
import { userActions, useUserStore } from '../../store';

const { SHOW_QUICK_DEPOSIT } = userActions;

export const useShowQuickDeposit = () => {
  const isShowQuickDeposit = useUserStore('isShowQuickDeposit');
  const toggleQuickDeposit = useCallback(() => {
    SHOW_QUICK_DEPOSIT(!isShowQuickDeposit);
  }, [isShowQuickDeposit]);

  return {
    toggleQuickDeposit,
    isShowQuickDeposit
  };
};
