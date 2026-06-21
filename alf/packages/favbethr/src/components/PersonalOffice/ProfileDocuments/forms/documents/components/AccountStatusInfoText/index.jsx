import { AText, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import getTranslationKeyByStatus from './utils/getTranslationKeyByStatus';

import styles from './index.module.css';

const AccountStatusInfoText = ({ statuses }) => {
  const { t } = useI18n();
  const translateKey = getTranslationKeyByStatus(statuses);

  if (!translateKey) {
    return null;
  }

  return (
    <InfoMessage
      icon="info"
      className={styles.info}
      iconWrapClassName={styles.icon}
    >
      <AText margin="0" size="s" color="po_txt_color_3">
        {t(translateKey)}
      </AText>
    </InfoMessage>
  );
};

export default AccountStatusInfoText;
