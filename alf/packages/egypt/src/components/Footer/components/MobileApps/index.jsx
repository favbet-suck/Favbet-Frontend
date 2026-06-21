import { AText, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const MobileApps = ({ mobileApps }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="m">
      <AText breed="B">{t('footer.mobileApps.title')}</AText>
      <Box gap="s" className={styles.mobileAppsWrapper}>
        {mobileApps.map(({ type, link }) => (
          <Box
            key={type}
            gap="s"
            to={link}
            target="_blank"
            component={LocalizedLink}
            className={styles.mobileApp}
          >
            <img src={`/minio/footer/snippets/apps/${type}.svg`} alt={type} />
            <Box direction="column" gap="xxs">
              <AText size="xs">{t(`footer.mobileApps.${type}.download`)}</AText>
              <AText size="m" breed="B">
                {t(`footer.mobileApps.${type}.platform`)}
              </AText>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
