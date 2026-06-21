import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const EmptyState = () => {
  const { t } = useI18n();

  return (
    <Box
      data-role="express-day-empty-state"
      className={styles.wrapper}
      align="center"
      direction="column"
    >
      <Box direction="column" justify="between" className={styles.content}>
        <AText
          size="l"
          color="betslip_txt_color_1"
          breed="BU"
          className={styles.title}
        >
          {t('expressDay.emptyState.title')}
        </AText>
        <AText
          size="l"
          breed="R"
          color="betslip_txt_color_1"
          className={styles.additionalText}
        >
          {t('expressDay.emptyState.additionalInfo')}
        </AText>
      </Box>
    </Box>
  );
};
