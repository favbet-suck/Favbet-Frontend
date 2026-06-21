import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const SuccessModal = () => {
  const { t } = useI18n();

  return (
    <Box gap="l" direction="column" align="center" className={styles.container}>
      <Icon
        name="icons/general/state/success2"
        color="txt_color_2"
        className={styles.icon}
      />
      <AText
        color="txt_color_1"
        breed="BU"
        size="2xl"
        align="center"
        className={clsx(styles.title, styles.fontWeightXbold)}
      >
        {t('web.withdraw.success.title1')}
        &nbsp;
        <AText
          color="accent_color_2"
          breed="BU"
          size="2xl"
          className={styles.fontWeightXbold}
        >
          {t('web.withdraw.success.title2')}
          &nbsp;
          <AText
            color="txt_color_1"
            breed="BU"
            size="2xl"
            className={styles.fontWeightXbold}
          >
            {t('web.withdraw.success.title3')}
          </AText>
        </AText>
      </AText>
    </Box>
  );
};
