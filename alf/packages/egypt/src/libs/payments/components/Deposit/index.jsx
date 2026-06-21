import {
  PAYMENT_SERVICE_IDS,
  PAYMENT_TYPES,
  PaymentsView,
  STORE_PROPS,
  useDeposit,
  usePaymentsStore,
  useSetActivePaymentType
} from '@namespace/payments-sw';
import { MisrDepositForm } from './PaymentForms/Misr';
import { UPGDepositForm } from './PaymentForms/UPG';

import styles from './index.module.css';

export const Deposit = () => {
  useSetActivePaymentType(PAYMENT_TYPES.DEPOSIT_FIAT);
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);

  const { onDeposit, isFetching: isCreatingTransaction } = useDeposit();

  const DepositForm = PAYMENT_SERVICE_IDS.UPG.includes(activeServiceId)
    ? UPGDepositForm
    : MisrDepositForm;

  return (
    <PaymentsView
      classNames={{
        wrapperClassName: styles.viewContainer,
        wrapperContentClassName: styles.wrapperContent
      }}
    >
      {activeServiceId && (
        <DepositForm
          key={activeServiceId}
          onDeposit={onDeposit}
          isCreatingTransaction={isCreatingTransaction}
        />
      )}
    </PaymentsView>
  );
};
