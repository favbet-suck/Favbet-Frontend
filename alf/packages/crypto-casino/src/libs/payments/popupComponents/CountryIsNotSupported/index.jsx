import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const CountryIsNotSupported = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" top="xl">
      <Icon
        className={styles.icon}
        color="sm_accent_color_2"
        name="icons/user_menu/globe"
      />
      <Box direction="column" align="center" className={styles.wrapper}>
        <AText breed="BU" size="l" top="l">
          {t('web.moonpay.notification.country_not_supported.line1')}
          &nbsp;
        </AText>
        <AText breed="BU" size="l" align="center">
          {t('web.moonpay.notification.country_not_supported.line2')}
        </AText>
      </Box>
    </Box>
  );
};
