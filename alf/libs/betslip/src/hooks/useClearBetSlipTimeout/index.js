import { useEffect } from 'react';
import { betslipActions } from '../../store';

export const CLEAR_COUPON_TIMEOUT = 10000;

const { SET_STORE_AMOUNT, CLEAN_STORE } = betslipActions;

const useClearBetslipTimeout = ({ shouldClearSuccessCoupon, isSuccess }) => {
  useEffect(() => {
    let timeoutId;
    if (shouldClearSuccessCoupon && isSuccess) {
      timeoutId = setTimeout(() => {
        (async () => {
          try {
            await SET_STORE_AMOUNT(0);
            await CLEAN_STORE();
          } catch (e) {
            console.error(e);
          }
        })();
      }, CLEAR_COUPON_TIMEOUT);
    }
    return () => clearTimeout(timeoutId);
  }, [shouldClearSuccessCoupon, isSuccess]);
};

export default useClearBetslipTimeout;
