import type { JSX } from 'react';
import { useWithdraw } from '../hooks';
import { HandleWithdraw } from './withdraw';

type WithdrawPaymentFormProps = {
  isCreatingTransaction: boolean;
  shouldShowAmountCurrency: boolean;
  resultData?: ReturnType<typeof useWithdraw>['resultData'];
  onWithdraw: HandleWithdraw;
};

export type WithdrawPaymentForm = (
  props: WithdrawPaymentFormProps
) => JSX.Element;
