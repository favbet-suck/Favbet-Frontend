import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import appstoreImage from './images/appstore.png';
import googleplayIcon from './images/googleplay.png';

import styles from './index.module.css';

export const ProfileMenuDownloadApp = () => {
  const { t } = useI18n();
  const [settings] = useContext(SiteSettingsContext);
  const { siteConfig: { androidLink = '', iosLink = '' } = {} } = settings;

  const onClick = (value) => {
    window.open(value, '_self');
  };

  return (
    <Box className={styles.wrapper}>
      <Box gap="xs">
        <AText breed="R" size="s" color="po_txt_color_1">
          {t('footer.mobileapps.title1')}
        </AText>
        <AText breed="R" size="s" color="txt_color_5">
          {t('footer.mobileapps.title2')}
        </AText>
      </Box>

      <Box className={styles.socialMediaContainer} gap="s">
        <Box
          onClick={() => {
            onClick(iosLink);
          }}
        >
          <img src={appstoreImage} alt="appstore" className={styles.image} />
        </Box>

        <Box
          onClick={() => {
            onClick(androidLink);
          }}
        >
          <img src={googleplayIcon} alt="googleplay" className={styles.image} />
        </Box>
      </Box>
    </Box>
  );
};
