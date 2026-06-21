import clsx from 'clsx';
import { DateTime } from 'luxon';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const FooterClock = () => {
  const { t } = useI18n();
  const { year } = DateTime.local();

  return (
    <Box
      direction="column"
      align="center"
      className={clsx([styles.clockWrapper])}
    >
      <AText color="footer_txt_2" className={styles.clock}>
        &copy; {year} eurocasino365.com | {t('web.footer.allRights.reserved')}
      </AText>
    </Box>
  );
};

export default FooterClock;
