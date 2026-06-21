import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface UA13SocialMedia {
  link: string;
  icon: {
    [key: string]: string;
  };
}

const SocialMedia = () => {
  const { t, language } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { footer = {} } = useOtherSettings();

  const { socialMediaList = [] } = footer;

  if (isEmpty(socialMediaList)) {
    return null;
  }

  return (
    <Box direction="column" flex="1" className={styles.socialMediaWrapper}>
      <AText breed="BU" size="l" color="footer_txt_2">
        {t('footer.navigation.socialMedia')}
      </AText>
      <Box className={styles.socialMedia}>
        {socialMediaList.map(({ link, icon }: UA13SocialMedia) => {
          const actualIcon = icon[language] || icon.default;

          return (
            <Box
              key={actualIcon}
              component={LocalizedLink}
              to={link}
              {...(!isDesktop ? { flex: '1' } : {})}
              // @ts-expect-error TODO: same issue with box props here in case when component is passed
              target="_blank"
            >
              <img src={actualIcon} key={actualIcon} alt="" />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default SocialMedia;
