import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const ShowMoreCryptoCard = ({ title, icon, onClick }) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.cardWrapper}
      align="center"
      direction="column"
      gap="s"
      onClick={onClick}
    >
      <Box className={styles.iconWrapper}>
        <Icon
          name={`icons/general/nav/${icon}`}
          size="s"
          color="btn_primary_txt_color_2"
          className={styles.icon}
        />
      </Box>

      <AText color="txt_color_1">
        {t(`web.paymentsPopup.methods.${title}`)}
      </AText>
    </Box>
  );
};
