import { getThemesComponent } from '@namespace/themes';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { CryptoCurrencyDepositForm as DefaultCryptoCurrencyDepositForm } from './index';

export const CryptoCurrencyDepositForm: DepositPaymentForm = getThemesComponent(
  DefaultCryptoCurrencyDepositForm,
  'CryptoCurrencyDepositForm'
);
