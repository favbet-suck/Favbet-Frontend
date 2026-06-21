import { AText, Box } from '@alf/uikit';
import { useOtherSettings, useSiteSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import SocialMedia from '../SocialMedia';

import styles from './index.module.css';

const MobileApps = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { isShowFSTextForAppDownloading = false } = useOtherSettings();
  const {
    siteConfig: { androidLink = '', iosLink = '' }
  } = useSiteSettings();

  return (
    <Box top="l" className={styles.mobileAppsWrapper}>
      <Box direction="column" className={styles.mobileApps}>
        <AText
          breed="BU"
          size="2xl"
          color="footer_txt_2"
          className={styles.mobileAppsTitleWrapper}
        >
          {t('footer.mobileApps.title1')}
          <br className={styles.br} />
          <AText size="2xl" breed="BU" className={styles.mobileAppsTitle}>
            {t('footer.mobileApps.title2')}
          </AText>
        </AText>
        <Box top="m" gap="s" align="start" className={styles.appsWrapper}>
          <Box
            {...(iosLink && { component: LocalizedLink, to: iosLink })}
            target="_blank"
          >
            <img src="/minio/footer/snippets/appstore.svg" alt="appstore" />
          </Box>
          <Box
            {...(androidLink && { component: LocalizedLink, to: androidLink })}
            target="_blank"
          >
            <img
              src="/minio/footer/snippets/googleplayicon.svg"
              alt="googleplay"
            />
          </Box>
        </Box>
        {!isDesktop && isShowFSTextForAppDownloading && (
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
        <img
          className={styles.appInPhone}
          width="272px"
          height="148px"
          src="/minio/footer/snippets/app-in-phone-new.png"
          alt=""
        />
      </Box>

      <Box className={styles.socialMediaWrapper}>
        <SocialMedia />
      </Box>
    </Box>
  );
};

export default MobileApps;
