import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const SecureVerification = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="m">
      <AText breed="B">{t('footer.secureVerification')}</AText>
      <Box align="start" gap="m">
        <img src="/minio/footer/snippets/kycaid.svg" alt="kycaid" />
        <AText size="s" className={styles.secureVerificationDescription}>
          {t('footer.secureVerification.description')}
        </AText>
      </Box>
    </Box>
  );
};
