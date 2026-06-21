import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface UA14SocialMedia {
  link: string;
  icon: {
    [key: string]: string;
  };
}

const SocialMedia = () => {
  const { language, t } = useI18n();
  const { footer = {} } = useOtherSettings();

  const { socialMediaList = [] }: { socialMediaList: UA14SocialMedia[] } =
    footer;

  if (isEmpty(socialMediaList)) {
    return null;
  }

  return (
    <Box className={styles.socialMedia}>
      <AText breed="B" color="footer_txt_2" className={styles.supportTitle}>
        {t('footer.navigation.socialMeasures')}
      </AText>
      <Box justify="center" gap="s">
        {socialMediaList.map(({ link, icon }) => {
          const actualIcon = icon[language] || icon.default;

          return (
            <Box
              key={actualIcon}
              component={LocalizedLink}
              // @ts-expect-error TODO: same issue with box props here in case when component is passed
              to={link}
              target="_blank"
            >
              <img src={actualIcon} key={actualIcon} alt="" width={42} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default SocialMedia;
