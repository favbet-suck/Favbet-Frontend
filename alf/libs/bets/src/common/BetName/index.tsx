import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { BetNameProps } from '../types';

import styles from './index.module.css';

export const BetName = ({ live, name }: BetNameProps) => {
  const { t } = useI18n();

  return (
    <Box align="center" className={styles.general}>
      {live && (
        <Box
          data-role="outcome-live-status"
          flex="0 0 auto"
          className={styles.titleLive}
        >
          <AText size="xs" breed="BU" color="betslip_accent_color_1">
            {t('betslip.title.live')}
          </AText>
        </Box>
      )}
      <AText
        size="s"
        color="betslip_txt_color_1"
        className={styles.nameContainer}
        data-role="outcome-participants"
      >
        {name}
      </AText>
    </Box>
  );
};
