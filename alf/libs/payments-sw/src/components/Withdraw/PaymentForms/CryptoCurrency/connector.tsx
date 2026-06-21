import { getThemesComponent } from '@namespace/themes';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { CryptoCurrencyWithdrawForm as DefaultCryptoCurrencyWithdrawForm } from './index';

export const CryptoCurrencyWithdrawForm: WithdrawPaymentForm =
  getThemesComponent(
    DefaultCryptoCurrencyWithdrawForm,
    'CryptoCurrencyWithdrawForm'
  );
