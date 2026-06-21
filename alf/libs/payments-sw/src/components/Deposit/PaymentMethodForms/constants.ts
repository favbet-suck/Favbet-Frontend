import { DepositPaymentForm } from '../../../types/depositPaymentForm';
import { DepositPaymentMethodId } from '../../../types/paymentMethodId';
import { ApplePay } from './ApplePay/connector';
import { CryptoCurrency } from './CryptoCurrency/connector';
import { P2P } from './P2P/connector';
import { VisaMaster } from './VisaMaster/index';

export const DEPOSIT_PAYMENT_FORMS_MAP: Record<
  DepositPaymentMethodId,
  DepositPaymentForm
> = {
  'deposit-p2p': P2P,
  'deposit-test-p2p': P2P,
  'deposit-apple-pay': ApplePay,
  'deposit-visa-master': VisaMaster,
  'deposit-test-visa-master': VisaMaster,
  'deposit-crypto': CryptoCurrency,
  'deposit-mono-c2c': VisaMaster
};
