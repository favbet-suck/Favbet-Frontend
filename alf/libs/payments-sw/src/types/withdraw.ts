import { FC } from 'react';
import { WithdrawParams } from '../api/balance/types';
import { useWithdraw } from '../hooks';
import { FormMethods } from './formMethods';

type HandleWithdrawData = Partial<WithdrawParams>;

type HandleWithdrawOptions = {
  methods: FormMethods;
  isPreWagerCancelConfirmed?: boolean;
  showMsg?: boolean;
};

export type HandleWithdraw = (
  data: HandleWithdrawData,
  options: HandleWithdrawOptions
) => Promise<void>;

export type WithdrawPaymentFormProps = {
  isCreatingTransaction: boolean;
  shouldShowAmountCurrency: boolean;
  resultData: ReturnType<typeof useWithdraw>['resultData'];
  onWithdraw: HandleWithdraw;
  isAtw?: boolean;
  atwInfo?: {
    currency: string;
    atw: number;
  } | null;
};

export type WithdrawPaymentForm = FC<WithdrawPaymentFormProps>;
