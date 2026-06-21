import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PassportInVerificationMessage = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.wrapper} padding="s" gap="m" direction="column">
      <Box gap="s">
        <Icon
          className={styles.icon}
          name="icons/general/hourglass"
          size="ms"
        />
        <Box direction="column">
          <AText size="m" color="po_txt_color_1">
            {t('web.balance.withdrawal.notverified.info')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
