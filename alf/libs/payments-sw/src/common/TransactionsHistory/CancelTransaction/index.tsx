import { useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { cancelWithdrawal } from '../../../api/cancelWithdrawal';
import { usePaymentFormModal } from '../../../hooks/usePaymentFormModal';
import { SourceItem } from '../../../types/history';
import { PaymentFormModal } from '../../PaymentFormModal';

import styles from './index.module.css';

export type CancelTransactionProps = {
  id: number;
  amount: number;
  parent: SourceItem | null;
  isChild?: boolean;
  reloadHistory: () => void;
};

export const CancelTransaction = ({
  amount,
  parent,
  isChild,
  id,
  reloadHistory
}: CancelTransactionProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useI18n();
  const { showModal, hideModal, modalTitle, isOpenModal } =
    usePaymentFormModal();
  const { successNotification, warningNotification } = useNotifications();

  const totalAmount = useMemo(
    () =>
      isChild && parent
        ? Math.abs(parent.amount) + Math.abs(amount)
        : Math.abs(amount),
    [amount, isChild, parent]
  );

  const handleOpenModal = useCallback(() => {
    showModal(t('web.balance.cancel.transaction.popup.title'));
  }, [showModal, t]);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    const transactionId = isChild && parent ? parent.id : id;

    const [error] = await asyncAttempt(cancelWithdrawal, transactionId);
    setIsLoading(false);

    if (error) {
      warningNotification(t(`accountingmessages.${error.errorCode}`));
      hideModal();
      reloadHistory();
      return;
    }

    successNotification(t('web.balance.sw.forms.withdrawal_cancel_success'));
    hideModal();
    reloadHistory();
  }, [
    hideModal,
    id,
    isChild,
    parent,
    reloadHistory,
    successNotification,
    t,
    warningNotification
  ]);

  return (
    <>
      <Box className={clsx([styles.wrapper, isChild && styles.child])}>
        <Button
          className={styles.cancelButton}
          intent="quaternary"
          onClick={handleOpenModal}
        >
          {t('web.pankeeper.cancel')}
        </Button>
      </Box>

      {isOpenModal && (
        <PaymentFormModal
          data-role="cancel-transaction-modal"
          title={modalTitle}
          withCloseIcon={false}
          hideModal={hideModal}
          titleBreed="BU"
          titleSize="m"
        >
          <Box
            direction="column"
            padding="s 0"
            gap="s"
            className={styles.modalContent}
          >
            <AText size="xl">
              {t('web.balance.cancel.transaction.popup.subtitle1', [
                totalAmount
              ])}
            </AText>
            <InfoMessage icon="info">
              {t('web.balance.cancel.transaction.popup.subtitle2')}
            </InfoMessage>
            <Button
              className={styles.submitButton}
              onClick={handleSubmit}
              processing={isLoading}
            >
              {t('web.balance.cancel.transaction.popup.confirm.button')}
            </Button>
            <Button intent="secondary" onClick={hideModal}>
              {t('web.balance.cancel.transaction.popup.cancel.button')}
            </Button>
          </Box>
        </PaymentFormModal>
      )}
    </>
  );
};
