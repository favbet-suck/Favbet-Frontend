import { WithdrawalPaymentMethodId } from '../../../types/paymentMethodId';
import { WithdrawPaymentForm } from '../../../types/withdraw';
import { CryptoCurrency } from './CryptoCurrency/connector';
import { IbanTransfer } from './IbanTransfer/connector';
import { P2P } from './P2P/connector';
import { VisaMaster } from './VisaMaster/index';

export const WITHDRAW_PAYMENT_FORMS_MAP: Record<
  WithdrawalPaymentMethodId,
  WithdrawPaymentForm
> = {
  'withdrawal-p2p': P2P,
  'withdrawal-test-p2p': P2P,
  'withdrawal-visa-master': VisaMaster,
  'withdrawal-test-visa-master': VisaMaster,
  'withdrawal-iban-transfer': IbanTransfer,
  'withdrawal-crypto': CryptoCurrency
};
