import { useCallback, useEffect, useState } from 'react';
import { isNil } from 'lodash-es';
import { useGetCurrencySymbol } from '@namespace/common';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { topUpBalance, withdraw } from '../../api/moneybox';
import { STORE_PROPS, usePaymentsStore } from '../../store';
import { useGetMoneyboxBalance } from '../useGetMoneyboxBalance';

type UpdateBalanceData = {
  amount: string;
};

const NOT_ENOUGH_FUNDS_ERR = 'fin_engine_12';

export const useMoneyboxBalance = () => {
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const moneyboxBalance = usePaymentsStore(STORE_PROPS.MONEYBOX_BALANCE);
  const [isLoading, setIsLoading] = useState(false);
  const { currency: userCurrency } = useActiveWalletFields(['currency']);

  const balanceProps = moneyboxBalance.find(
    ({ currency }) => currency === userCurrency
  );
  const { balance = 0, currency: activeCurrency = 'UAH' } = balanceProps || {};
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(activeCurrency);
  const currentBalance = `${Number(balance).toFixed(2)} ${currencySymbol}`;

  const { getMoneyboxBalance } = useGetMoneyboxBalance();
  useEffect(() => {
    getMoneyboxBalance();
  }, [getMoneyboxBalance]);

  const updateBalance = useCallback(
    async (data: UpdateBalanceData, isTopUpBalance: boolean) => {
      const balanceAction = isTopUpBalance ? topUpBalance : withdraw;
      const payload = {
        amount: String(data?.amount),
        currency: activeCurrency
      };
      setIsLoading(true);
      const [error, result] = await asyncAttempt(balanceAction, payload);
      setIsLoading(false);

      const successNtf = t(
        isTopUpBalance
          ? 'web.balance.moneybox.completion.success.details'
          : 'web.balance.moneybox.completion.success.break_details'
      );

      if (!error) {
        successNotification(successNtf);
        await getMoneyboxBalance();
      } else {
        const { errorCode } = error || {};
        const ntf = t(
          errorCode === NOT_ENOUGH_FUNDS_ERR
            ? 'web.balance.moneybox.completion.failure.insufficient_funds'
            : 'web.balance.moneybox.completion.failure.generic_error'
        );
        errorNotification(ntf);
      }
      return result;
    },
    [
      activeCurrency,
      errorNotification,
      getMoneyboxBalance,
      successNotification,
      t
    ]
  );

  return {
    isMoneyboxAvailable: !isNil(balanceProps),
    balance: currentBalance,
    updateBalance,
    isLoading
  };
};
