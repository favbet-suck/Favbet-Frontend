import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { PaymentsView } from '../PaymentsView';
import { WithdrawForm } from '../WithdrawForm';

export const Withdraw = () => {
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  return (
    <PaymentsView type={PAYMENT_TYPES.WITHDRAW}>
      {activePaymentType === PAYMENT_TYPES.WITHDRAW && <WithdrawForm />}
    </PaymentsView>
  );
};
