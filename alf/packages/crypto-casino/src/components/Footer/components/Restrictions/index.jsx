import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { CurrencyExchange } from '../CurrencyExchange';
import { AnjouanLicense } from './components/AnjouanLicense';

import styles from './index.module.css';

export const Restrictions = () => {
  const { t } = useI18n();

  const isAnjouanLicenseShown = ['localhost:3000', 'claps.com'].includes(
    window.location.host
  );

  return (
    <Box direction="column" className={styles.wrapper} gap="m">
      <Box gap="m" direction="column">
        <img
          loading="lazy"
          src="/images/logo/logoSecondary.svg"
          className={styles.logo}
          alt="claps logo"
        />
      </Box>
      <Box className={styles.contentWrapper}>
        <AText breed="R" color="txt_color_3" size="m">
          {t('footer.curacao.restrictions')}
        </AText>
        <Box className={styles.rightSectionWrapper}>
          <Box className={styles.iconsWrapper} align="center">
            {isAnjouanLicenseShown && <AnjouanLicense />}
            <img
              loading="lazy"
              src="/minio/footer/18.svg"
              height="52px"
              alt="18+"
              className={styles.icon}
            />
            <Box className={styles.mobExchangeWrapper}>
              <CurrencyExchange />
            </Box>
          </Box>

          <Box direction="column" justify="between" align="end" gap="m">
            <Box className={styles.desktopExchangeWrapper}>
              <CurrencyExchange />
            </Box>
            <AText
              color="txt_color_2"
              size="m"
              align="center"
              className={styles.copyright}
            >
              {t('footer.availableNetwork.restrictions.copyright')}
            </AText>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
