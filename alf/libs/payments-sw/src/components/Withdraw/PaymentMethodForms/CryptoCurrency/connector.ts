import { getThemesComponent } from '@namespace/themes';
import { CryptoCurrency as DefaultCryptoCurrency } from './index';

export const CryptoCurrency = getThemesComponent(
  DefaultCryptoCurrency,
  'CryptoCurrencyWithdrawPaymentMethodForm'
);
