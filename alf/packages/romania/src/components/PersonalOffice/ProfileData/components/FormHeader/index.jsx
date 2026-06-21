import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const FormHeader = ({ headerKey }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.formHeader}>
      <AText breed="B">{t(headerKey)}</AText>
    </Box>
  );
};
