import { useEffect } from 'react';
import { bonusesActions, useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { PAYMENT_TYPES, useGetPaymentService } from '@namespace/payments-sw';
import { useWithdrawHandlers } from '../useWithdrawHandlers';

const { FETCH_ACTIVE_WITHDRAW_BONUSES, FETCH_WAGER_BONUSES } = bonusesActions;

export const usePreWagerBonusesObserverOnWithdraw = (activeServiceId) => {
  const { onSuccess: handleSuccess, onError } = useWithdrawHandlers();
  const activeWagerBonus = useActiveBsWithdrawBonus();

  const { isPreWagerBonusesEnabled = false, bonuses = {} } = useOtherSettings();
  const { allowBonusCheckOnWithdrawalPageOnly = false } = bonuses;

  const { currency } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW_FIAT);

  useEffect(() => {
    if (
      isPreWagerBonusesEnabled &&
      allowBonusCheckOnWithdrawalPageOnly &&
      currency &&
      activeServiceId
    ) {
      FETCH_ACTIVE_WITHDRAW_BONUSES({
        currency
      });
    }
  }, [
    isPreWagerBonusesEnabled,
    currency,
    allowBonusCheckOnWithdrawalPageOnly,
    activeServiceId
  ]);

  const onSuccess = () => {
    handleSuccess();
    activeWagerBonus &&
      FETCH_WAGER_BONUSES({
        isPreWagerBonusesEnabled
      });
    setTimeout(
      () =>
        FETCH_ACTIVE_WITHDRAW_BONUSES({
          currency
        }),
      1000
    );
  };

  return { onSuccess, onError };
};
