import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const Restrictions = () => {
  const { t } = useI18n();

  return (
    <Box top="l" gap="m" className={styles.wrapper}>
      <Box direction="column" gap="s">
        <AText color="footer_txt_2" className={styles.text}>
          {t('footer.license.restrictions')}
        </AText>
        <AText color="footer_txt_2" className={styles.text}>
          {t('footer.copyright.allRightsReserved')}
        </AText>
      </Box>
      <Image name="footer/18" />
    </Box>
  );
};
