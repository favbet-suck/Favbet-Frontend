import { useCallback } from 'react';
import { useI18n } from '@namespace/i18n/src';
import { MODAL_FORM_VIEW_TYPES } from '../../constants';
import { usePaymentFormModal } from '../../hooks';
import { CreateMicrotransactionModal } from '../CreateMicrotransactionModal';
import { InfoScreen } from '../InfoScreen';

type CreateMicrotransactionInfoMessageProps = {
  fetchCards: () => Promise<void>;
};

export const CreateMicrotransactionInfoMessage = ({
  fetchCards
}: CreateMicrotransactionInfoMessageProps) => {
  const { t } = useI18n();
  const { showModal, hideModal, modalTitle, isOpenModal } =
    usePaymentFormModal();

  const onOpenPopup = useCallback(() => {
    showModal(
      t('web.balance.verification.add_new_card'),
      MODAL_FORM_VIEW_TYPES.CREATE_MICROTRANSACTION
    );
  }, [showModal, t]);
  return (
    <>
      <InfoScreen
        title="web.balance.verification.emptycardstext"
        image="wallet"
        icon="'icons/general/action/create'"
        actionTitle="web.balance.verification.add_new_card"
        actionProps={{
          onClick: onOpenPopup
        }}
      />
      {isOpenModal && (
        <CreateMicrotransactionModal
          title={modalTitle}
          hideModal={hideModal}
          fetchCards={fetchCards}
        />
      )}
    </>
  );
};
