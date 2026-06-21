import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type BonusBackHeaderType = {
  title: string;
};

export const BonusBackHeader: FC<BonusBackHeaderType> = ({ title }) => {
  const { t } = useI18n();
  const { goBack } = useHistory();

  return (
    <Box
      data-role="go-back-button"
      className={styles.wrapper}
      direction="column"
    >
      <Box className={styles.header} align="center">
        <Box className={styles.backIconWrapper} onClick={goBack}>
          <Icon
            name="icons/general/nav/back"
            color="po_subheader_txt_color_1"
            size="m"
            className={styles.backIcon}
          />
        </Box>
        <AText breed="RU" size="m" color="po_subheader_txt_color_1">
          {title || t('personalOffice.bonuses.bonusDetails.bonusDetail')}
        </AText>
      </Box>
    </Box>
  );
};
