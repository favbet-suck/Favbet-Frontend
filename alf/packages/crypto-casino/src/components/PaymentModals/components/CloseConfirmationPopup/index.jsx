import { AText } from '@alf/uikit';
import { CloseFrameConfirmationWrapper } from '../CloseFrameConfirmationWrapper';

import styles from './index.module.css';

export const CloseConfirmationPopup = ({
  t,
  onCloseConfirmation,
  onClosePayment,
  hideCloseIcon = false
}) => {
  return (
    <CloseFrameConfirmationWrapper
      onCloseConfirmation={onCloseConfirmation}
      onClosePayment={onClosePayment}
      hideCloseIcon={hideCloseIcon}
    >
      <AText align="center" className={styles.title}>
        {t('web.payment.close.confirmation.title')}
      </AText>
    </CloseFrameConfirmationWrapper>
  );
};
