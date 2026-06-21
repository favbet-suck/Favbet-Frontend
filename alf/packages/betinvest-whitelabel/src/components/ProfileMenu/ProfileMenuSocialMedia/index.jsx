import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ProfileMenuSocialMedia = () => {
  const { t } = useI18n();
  const { socialMediaLink = {} } = useOtherSettings();
  const socialMediaList = Object.entries(socialMediaLink);

  const onIconClick = (value) => {
    window.open(value, '_target');
  };

  return (
    <Box gap="s" direction="column" align="center">
      <AText breed="R" size="s" color="footer_txt_2">
        {t('footer.navigation.socialmedia')}
      </AText>

      <Box gap="m">
        {socialMediaList.map(([key, value]) => {
          return (
            <Box
              onClick={() => {
                onIconClick(value);
              }}
              key={key}
              className={clsx([styles[`${key}Icon`]], styles.icon)}
            />
          );
        })}
      </Box>
    </Box>
  );
};
