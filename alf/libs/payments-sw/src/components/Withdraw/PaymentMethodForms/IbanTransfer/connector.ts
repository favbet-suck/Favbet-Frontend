import { getThemesComponent } from '@namespace/themes';
import { IbanTransfer as DefaultIbanTransfer } from './index';

export const IbanTransfer = getThemesComponent(
  DefaultIbanTransfer,
  'IbanTransferWithdrawPaymentMethodForm'
);
