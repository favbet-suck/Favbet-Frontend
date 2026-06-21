import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useIsFiatMethodsAllowed } from '../../hooks';
import { PaymentsView } from '../PaymentsView';
import { WithdrawFiatForm } from './WithdrawFiatForm';

export const WithdrawFiat = ({
  method,
  currency,
  setRedirectUrl,
  isShowSuccessModal,
  setIsShowSuccessModal
}) => {
  const activePaymentType = usePaymentsStore(STORE_PROPS.ACTIVE_PAYMENT_TYPE);
  const { isAllPaymentMethodsEmpty } = useIsFiatMethodsAllowed(
    PAYMENT_TYPES.WITHDRAW_FIAT
  );

  return (
    <PaymentsView
      type={PAYMENT_TYPES.WITHDRAW_FIAT}
      isAllPaymentMethodsEmpty={isAllPaymentMethodsEmpty}
    >
      {activePaymentType === PAYMENT_TYPES.WITHDRAW_FIAT && (
        <WithdrawFiatForm
          key={`${method}-${currency}`}
          currency={currency}
          method={method}
          setRedirectUrl={setRedirectUrl}
          isShowSuccessModal={isShowSuccessModal}
          setIsShowSuccessModal={setIsShowSuccessModal}
        />
      )}
    </PaymentsView>
  );
};
