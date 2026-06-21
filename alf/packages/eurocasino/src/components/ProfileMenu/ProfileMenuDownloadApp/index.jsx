import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import appstoreImage from './images/appstore.png';
import googleplayIcon from './images/googleplay.png';

import styles from './index.module.css';

export const ProfileMenuDownloadApp = () => {
  const { t } = useI18n();
  const [settings] = useContext(SiteSettingsContext);
  const { isShowFSTextForAppDownloading = false } = useOtherSettings();
  const { siteConfig: { androidLink = '', iosLink = '' } = {} } = settings;

  const onClick = (value) => {
    window.open(value, '_self');
  };

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.menuWrapper}>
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
            <img
              src={googleplayIcon}
              alt="googleplay"
              className={styles.image}
            />
          </Box>
        </Box>
      </Box>
      {isShowFSTextForAppDownloading && (
        <Box className={styles.fsBonus}>
          <Icon name="icons/general/bonuses" size="l" color="txt_color_5" />
          <Box direction="column">
            <AText breed="B" color="txt_color_5" size="s">
              {t('footer.mobileapps.freespinbonus.1')}
            </AText>
            <AText breed="B" color="txt_color_5" size="s">
              {t('footer.mobileapps.freespinbonus.2')}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
