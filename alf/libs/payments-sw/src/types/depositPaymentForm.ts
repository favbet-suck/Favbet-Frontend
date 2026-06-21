import { FC } from 'react';
import { OnDeposit, OnDepositParams } from '../hooks/useDeposit';

export type DepositPaymentFormProps = {
  isCreatingTransaction: boolean;
  shouldShowAmountCurrency: boolean;
  onDeposit: (...params: OnDepositParams) => ReturnType<OnDeposit> | null;
};

export type DepositPaymentForm = FC<DepositPaymentFormProps>;
