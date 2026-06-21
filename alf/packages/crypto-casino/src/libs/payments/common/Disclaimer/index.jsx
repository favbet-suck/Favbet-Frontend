import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Disclaimer = ({ text }) => {
  const { t } = useI18n();
  return (
    <Box className={styles.disclaimer}>
      <AText
        color="input_help_txt"
        dangerouslySetInnerHTML={{ __html: t(text) }}
      />
    </Box>
  );
};
