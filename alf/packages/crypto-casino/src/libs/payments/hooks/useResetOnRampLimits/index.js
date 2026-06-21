import { useEffect } from 'react';
import { paymentsActions } from '@namespace/payments-sw';

const { SET_CRYPTO_LIMITS } = paymentsActions;

export const useResetOnRampLimits = () => {
  useEffect(() => {
    return () => {
      SET_CRYPTO_LIMITS(null);
    };
  }, []);
};
