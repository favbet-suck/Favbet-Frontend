import { AText, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const VerificationRequiredMessage = () => {
  const { t } = useI18n();

  return (
    <InfoMessage icon="info" className={styles.info}>
      <AText className={styles.infoText} size="s" color="po_txt_color_3">
        {t('personalOffice.documents.verification.info')}
      </AText>
    </InfoMessage>
  );
};

export default VerificationRequiredMessage;
