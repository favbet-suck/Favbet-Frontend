import { AText, Box } from '@alf/uikit';
import { ReCaptcha } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const Restrictions = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.restrictionsWrapper}>
      <Box direction="column" gap="s" className={styles.copyrightWrapper}>
        <AText color="footer_txt_1" size="xs" className={styles.text}>
          {t('footer.license.restrictions')}
        </AText>
        <AText color="footer_txt_1" size="xs" breed="B" className={styles.text}>
          {t('footer.copyright.allRightsReserved')}
        </AText>
      </Box>
      <Box justify="center" className={styles.icons}>
        <img
          src="/minio/footer/snippets/gambleawere.svg"
          height="40px"
          alt=""
        />
        <ReCaptcha className={styles.recaptcha} />
      </Box>
    </Box>
  );
};

export default Restrictions;
