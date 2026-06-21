import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ConfirmationDates = ({ period }) => {
  const { t } = useI18n();

  return (
    <Box padding="m 0" margin="0 0 m" gap="xs" className={styles.wrapper}>
      <AText color="po_txt_color_3">
        {t('responsibleGambling.realityCheck.form.period')}
      </AText>
      <AText breed="B">
        {period} {t('responsibleGambling.realityCheck.minutes')}
      </AText>
    </Box>
  );
};
