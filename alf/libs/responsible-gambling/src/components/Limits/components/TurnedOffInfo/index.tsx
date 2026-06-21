import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

interface IProps {
  startDate: string;
}

export const TurnedOffInfo: FC<IProps> = ({ startDate }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.info} padding="s m s m">
      <Icon
        color="notification_txt_color_1"
        name="icons/general/alert/info"
        size="s"
        className={styles.iconWrap}
      />

      <AText color="notification_txt_color_1" size="s" align="left">
        {t('responsibleGambling.limits.popup.confirmation.off', [startDate])}
      </AText>
    </Box>
  );
};
