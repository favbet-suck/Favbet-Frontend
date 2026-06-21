import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const Alert = () => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.alertWrapper}
      gap="s"
      padding="s"
      bottom="ms"
      align="center"
    >
      <Icon
        size="l"
        name="icons/general/state/in-process"
        color="notification_icon"
      />
      <AText breed="R" size="m" color="notification_txt_color_1">
        {t('web.withdraw.alert.info')}
      </AText>
    </Box>
  );
};
