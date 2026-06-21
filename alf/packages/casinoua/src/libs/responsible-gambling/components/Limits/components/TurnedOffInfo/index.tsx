import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type TurnedOffInfoProps = {
  startDate: string;
};

const TurnedOffInfo: FC<TurnedOffInfoProps> = ({ startDate }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.info} padding="s m s m">
      <Icon
        color="txt_color_4"
        name="icons/general/alert/info"
        size="s"
        className={styles.iconWrap}
      />

      <AText color="txt_color_4" size="s" align="left">
        {t('responsibleGambling.limits.popup.confirmation.off', [startDate])}
      </AText>
    </Box>
  );
};

export default TurnedOffInfo;
