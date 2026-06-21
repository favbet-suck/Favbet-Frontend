import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { OtherSettingsFooter } from '../../types';

import styles from './index.module.css';

const SecureVerification = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { footer }: { footer: OtherSettingsFooter } = useOtherSettings();
  const { secureVerificationImages = [] } = footer || {};

  return (
    <Box
      direction="column"
      flex="1"
      className={styles.secureVerificationWrapper}
    >
      <AText breed="BU" size="l" color="footer_txt_2">
        {t('footer.navigation.secureVerification')}
      </AText>
      <AText size="xs" color="footer_txt_1" className={styles.description}>
        {t('footer.navigation.secureverification.description')}
      </AText>
      <Box className={styles.secureVerification}>
        {secureVerificationImages.map((icon) => {
          return (
            <Box key={icon} {...(!isDesktop ? { flex: '1' } : {})}>
              <img src={icon} key={icon} alt="" />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default SecureVerification;
