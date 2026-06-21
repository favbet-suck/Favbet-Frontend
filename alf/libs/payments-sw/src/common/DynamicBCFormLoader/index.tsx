import { useOtherSettings } from '@namespace/cms';
import { BankCardDepositForm } from '../../components/Deposit/PaymentForms/BankCard';
import {
  BCDepositForm,
  BCDepositFormProps
} from '../../components/Deposit/PaymentForms/BC';
import { BCWithdrawForm } from '../../components/Withdraw/PaymentForms/BC';
import { PanKeeperWithdrawForm } from '../../components/Withdraw/PaymentForms/PanKeeperWithdrawForm';
import { PAYMENT_TYPES } from '../../constants';
import { STORE_PROPS, usePaymentsStore } from '../../store';
import { DepositPaymentFormProps } from '../../types/depositPaymentForm';
import { WithdrawPaymentFormProps } from '../../types/withdraw';

export const DynamicBCFormLoader = (
  props: BCDepositFormProps & WithdrawPaymentFormProps & DepositPaymentFormProps
) => {
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const { payments = {} } = useOtherSettings();
  const { disablePankeeperUI } = payments;
  const DepositForm = disablePankeeperUI ? BCDepositForm : BankCardDepositForm;
  const WithdrawForm = disablePankeeperUI
    ? BCWithdrawForm
    : PanKeeperWithdrawForm;
  const ServiceForm =
    activePaymentType === PAYMENT_TYPES.DEPOSIT ? DepositForm : WithdrawForm;

  return <ServiceForm {...props} />;
};
