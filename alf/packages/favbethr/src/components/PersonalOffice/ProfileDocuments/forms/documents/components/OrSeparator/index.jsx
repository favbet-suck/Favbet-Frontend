import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const OrSeparator = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.labelledLine} top="m" bottom="ms" justify="center">
      <AText
        size="m"
        transform="lowercase"
        color="po_txt_color_3"
        className={styles.labelledLineText}
      >
        {t('web.personaloffice.documents.or')}
      </AText>
    </Box>
  );
};

export default OrSeparator;
