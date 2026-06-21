import { Overlay } from '@alf/uikit';
import { CommonLoader } from '@namespace/common';
import { useThemeComponents } from '@namespace/themes';
import { EpayDepositForm as DefaultEpayDepositForm } from '../../components/Deposit/PaymentForms/Epay';
import { EpayWithdrawForm as DefaultEpayWithdrawForm } from '../../components/Withdraw/PaymentForms/Epay';
import { PAYMENT_TYPES } from '../../constants';
import { useGetBCConfig } from '../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../store';
import { DepositPaymentForm } from '../../types/depositPaymentForm';
import { WithdrawPaymentForm } from '../../types/withdrawPaymentForm';
import { DynamicBCFormLoader } from '../DynamicBCFormLoader';

const TARGET_SID = 10119;

// BankCardBalancer is a temporal solution to have the ability switching quickly between PanKeeper and h2h redirect
// implementations of Epay (10119) using CMS config. Should be removed once Epay(10119) with PanKeeper tested
// successfully on prod

export const BankCardBalancer: DepositPaymentForm & WithdrawPaymentForm = (
  props
) => {
  const {
    EpayDepositForm = DefaultEpayDepositForm,
    EpayWithdrawForm = DefaultEpayWithdrawForm
  } = useThemeComponents();
  const { config: isPankeeperOn, isBCConfigLoaded } = useGetBCConfig();
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const { serviceId } = useGetPaymentService(activePaymentType);
  const isTargetSid = serviceId === TARGET_SID;
  const isTokenFlow = isTargetSid && !isPankeeperOn;
  const DepositForm = isTokenFlow ? EpayDepositForm : DynamicBCFormLoader;
  const WithdrawForm = isTokenFlow ? EpayWithdrawForm : DynamicBCFormLoader;
  const ServiceForm =
    activePaymentType === PAYMENT_TYPES.DEPOSIT ? DepositForm : WithdrawForm;

  if (!isBCConfigLoaded) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }
  return <ServiceForm {...props} />;
};
