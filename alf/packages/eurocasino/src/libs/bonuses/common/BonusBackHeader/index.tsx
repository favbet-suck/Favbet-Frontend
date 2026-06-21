import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type BonusBackHeaderType = {
  title: string;
  bonusName: string;
};

export const BonusBackHeader: FC<BonusBackHeaderType> = ({
  title,
  bonusName
}) => {
  const { t } = useI18n();
  const { goBack } = useHistory();
  const { isDesktop } = useDeviceStore();

  return (
    <Box
      data-role="go-back-button"
      className={styles.wrapper}
      direction="column"
    >
      <Box className={styles.header} align="center">
        <Box className={styles.backIconWrapper} onClick={goBack}>
          <Icon
            name="icons/general/nav/left"
            color="po_subheader_txt_color_1"
            size={isDesktop ? 'm' : 'xs'}
            className={styles.backIcon}
          />
        </Box>
        <AText
          breed="B"
          size="xl"
          color="txt_color_1"
          breakWord="keep-all"
          overflow="ellipsis"
        >
          {t(title, bonusName)}
        </AText>
      </Box>
    </Box>
  );
};
