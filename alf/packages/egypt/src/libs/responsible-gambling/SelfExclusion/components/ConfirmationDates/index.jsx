import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PERIODS } from '@namespace/responsible-gambling';

import styles from './index.module.css';

export const ConfirmationDates = ({ period, activeTill, activeSince }) => {
  const { t } = useI18n();

  return (
    <Box
      top="m"
      gap="xxs"
      padding="m 0"
      direction="column"
      className={styles.wrapper}
    >
      <AText breed="R" size="m" color="po_txt_color_3">
        {t(`responsibleGambling.exclusionLimit.confirmDialog.text`)}
      </AText>
      <Box direction="row" align="end" gap="xs">
        <AText breed="R" size="m" color="po_txt_color_3">
          {t(`responsibleGambling.exclusionLimit.confirmDialog.text1`)}
        </AText>
        <AText breed="B" size="m" color="po_txt_color_1">
          {activeSince}
        </AText>
      </Box>
      {period !== PERIODS.INDEFINITE && (
        <Box direction="row" align="end" gap="xs">
          <AText breed="R" size="m" color="po_txt_color_3">
            {t(`responsibleGambling.exclusionLimit.confirmDialog.text2`)}
          </AText>
          <AText breed="B" size="m" color="po_txt_color_1">
            {activeTill}
          </AText>
        </Box>
      )}
    </Box>
  );
};
