import { useEffect } from 'react';
import { bonusesActions, useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useWithdrawHandlers } from '@namespace/payments-sw';
import { PAYMENT_SERVICES } from '../../constants';

const { FETCH_ACTIVE_WITHDRAW_BONUSES, FETCH_WAGER_BONUSES } = bonusesActions;

export const usePreWagerBonusesObserverOnWithdraw = ({
  currencyCodeCrypto,
  fiatCurrency,
  setValue
}) => {
  const { handleSuccess } = useWithdrawHandlers();
  const activeWagerBonus = useActiveBsWithdrawBonus();

  const { isPreWagerBonusesEnabled = false, bonuses = {} } = useOtherSettings();

  const { allowBonusCheckOnWithdrawalPageOnly = false } = bonuses;

  useEffect(() => {
    if (
      isPreWagerBonusesEnabled &&
      allowBonusCheckOnWithdrawalPageOnly &&
      (currencyCodeCrypto || fiatCurrency)
    ) {
      FETCH_ACTIVE_WITHDRAW_BONUSES({
        currency:
          currencyCodeCrypto ||
          PAYMENT_SERVICES[currencyCodeCrypto] ||
          fiatCurrency
      });
    }
  }, [
    isPreWagerBonusesEnabled,
    currencyCodeCrypto,
    fiatCurrency,
    allowBonusCheckOnWithdrawalPageOnly
  ]);

  const onSuccess = () => {
    const resetAmount = () => setValue('amount', '');
    handleSuccess({ showMsg: true, resetAmount });
    activeWagerBonus &&
      FETCH_WAGER_BONUSES({
        isPreWagerBonusesEnabled
      });
    setTimeout(
      () =>
        FETCH_ACTIVE_WITHDRAW_BONUSES({
          currency:
            PAYMENT_SERVICES[currencyCodeCrypto] ||
            currencyCodeCrypto ||
            fiatCurrency
        }),
      1000
    );
  };

  return { onSuccess };
};
