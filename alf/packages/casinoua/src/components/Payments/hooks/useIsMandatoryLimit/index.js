import { useStatuses } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '@namespace/payments-sw';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

const useIsMandatoryLimit = () => {
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { limits = {} } = useGetPaymentService(activePaymentType);
  const { max: maxDeposit } = limits;
  const { isNeedSetupLimits } = useStatuses({ isRepeatedSensitive: true });
  const { isNeedSetupDepositLimitCheck, isVerificationBeforeLimitFlow } =
    useOtherSettings();

  if (isVerificationBeforeLimitFlow && isNeedSetupLimits) {
    return false;
  }

  return isNeedSetupDepositLimitCheck && maxDeposit === 0;
};

export default useIsMandatoryLimit;
