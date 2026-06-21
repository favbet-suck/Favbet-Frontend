import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PageTitle = ({ title }) => {
  const { t } = useI18n();
  return (
    <Box className={styles.container} justify="start" align="center">
      <AText className={styles.title} color="txt_color_1" size="m">
        {t(title)}
      </AText>
      <Icon
        className={styles.icon}
        name="icons/user_menu/twenty-one"
        color="txt_color_1"
        size="l"
      />
    </Box>
  );
};
