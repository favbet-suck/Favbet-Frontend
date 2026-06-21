import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import type { TransactionStatus } from '@namespace/payments-sw';
import { getUserCryptoRate } from '@namespace/user';

type EventAttributes = {
  amount: string;
  currency: string;
  deposit_count: number;
  amount_in_eur?: number;
};

export const logDepositSuccessEvent = async (
  data: TransactionStatus & { countOfSuccessfulDeposits: number }
) => {
  const {
    currency: depositCurrency,
    amount: depositAmount,
    countOfSuccessfulDeposits
  } = data;
  const attributes: EventAttributes = {
    amount: depositAmount,
    currency: depositCurrency,
    deposit_count: countOfSuccessfulDeposits + 1
  };

  try {
    const { data: cryptoRate } = await getUserCryptoRate({
      currency: 'EUR'
    });

    attributes.amount_in_eur = cryptoRate[depositCurrency]
      ? Number(depositAmount) / Number(cryptoRate[depositCurrency])
      : undefined;
  } catch {
    attributes.amount_in_eur = undefined;
  }

  logAction(LOG_ACTIONS.DEPOSIT_SUCCESS, attributes);
};
