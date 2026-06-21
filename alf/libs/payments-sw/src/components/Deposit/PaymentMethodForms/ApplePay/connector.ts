import { getThemesComponent } from '@namespace/themes';
import { ApplePay as DefaultApplePay } from './index';

export const ApplePay = getThemesComponent(
  DefaultApplePay,
  'ApplePayPaymentMethodForm'
);
