import { useCallback, useMemo, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import {
  getKeyByServiceId,
  PAYMENT_TYPES,
  PaymentsView,
  PreWagerConfirmModal,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore,
  useSetActivePaymentType,
  useWithdraw
} from '@namespace/payments-sw';
import { usePreWagerBonusesObserverOnWithdraw } from '../../hooks';
import { MisrWithdrawForm } from './PaymentForms/Misr';

import styles from './index.module.css';

const { ACTIVE_SERVICE_ID, ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

const servicesFormsMap = {
  MISR_BANK_CARD: MisrWithdrawForm,
  MISR_IBAN: MisrWithdrawForm,
  MISR_PHONE: MisrWithdrawForm
};

export const Withdraw = () => {
  useSetActivePaymentType(PAYMENT_TYPES.WITHDRAW_FIAT);
  const { activeServiceId, activePaymentType } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    ACTIVE_PAYMENT_TYPE
  ]);

  const activeWagerBonus = useActiveBsWithdrawBonus();

  const { onWithdraw, resultData, isFetching } = useWithdraw();
  const { onSuccess, onError } =
    usePreWagerBonusesObserverOnWithdraw(activeServiceId);

  const [showPreWagerModal, setShowPreWagerModal] = useState(null);

  const isActiveWagerBonus = useMemo(
    () => !isEmpty(activeWagerBonus),
    [activeWagerBonus]
  );

  const executeWithdraw = useCallback(
    (amountValue, paymentToken) => {
      const payload = {
        amount: amountValue,
        paymentToken,
        isNodePayments: true,
        version: 'v2'
      };

      onWithdraw(payload, onSuccess, onError);
    },
    [onError, onSuccess, onWithdraw]
  );

  const handleWithdraw = useCallback(
    async (...args) => {
      const execute = () => {
        executeWithdraw(...args);
      };
      if (isActiveWagerBonus) {
        setShowPreWagerModal(() => execute);
      } else {
        execute();
      }
    },
    [isActiveWagerBonus, executeWithdraw]
  );

  const paymentsServices = useGetPaymentSystemsByType();
  const keyByServiceId = getKeyByServiceId(activeServiceId);

  const ServiceForm =
    activePaymentType === PAYMENT_TYPES.WITHDRAW_FIAT &&
    !isEmpty(paymentsServices)
      ? servicesFormsMap[keyByServiceId]
      : null;

  return (
    <PaymentsView
      classNames={{
        wrapperClassName: styles.viewContainer,
        wrapperContentClassName: styles.wrapperContent
      }}
      infoTextMessage={`web.balance.${isActiveWagerBonus ? 'withdraw' : 'deposit'}.attentionmessage`}
    >
      {showPreWagerModal && (
        <PreWagerConfirmModal
          onConfirm={showPreWagerModal}
          onClose={() => setShowPreWagerModal(null)}
        />
      )}
      {ServiceForm && (
        <ServiceForm
          key={activeServiceId}
          isCreatingTransaction={isFetching}
          shouldShowAmountCurrency={false}
          resultData={resultData}
          onWithdraw={handleWithdraw}
        />
      )}
    </PaymentsView>
  );
};
