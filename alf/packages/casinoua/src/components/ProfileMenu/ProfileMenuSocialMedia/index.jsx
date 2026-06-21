import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

export const ProfileMenuSocialMedia = () => {
  const { t, language } = useI18n();
  const { profileMenuSocialMediaList = [] } = useOtherSettings();

  if (isEmpty(profileMenuSocialMediaList)) {
    return null;
  }

  return (
    <Box gap="s" direction="column" align="center">
      <AText breed="R" size="m" color="footer_txt_2">
        {t('footer.navigation.socialmedia')}
      </AText>

      <Box gap="ms" wrap={true} justify="center" padding="0 m">
        {profileMenuSocialMediaList.map(({ link, icon }) => {
          const actualIcon = icon[language] || icon.default;

          return (
            <Box
              key={actualIcon}
              component={LocalizedLink}
              to={link}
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
