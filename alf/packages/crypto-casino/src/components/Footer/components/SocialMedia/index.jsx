import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { ACTION_LOCATIONS, LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const SocialMedia = () => {
  const { t } = useI18n();
  const { footer } = useOtherSettings();
  const { socialMediaList = [] } = footer;
  const { isMobile, isDesktop } = useDeviceStore();

  if (isEmpty(socialMediaList)) {
    return null;
  }

  return (
    <Box
      direction="column"
      gap={isMobile ? 'm' : 'lg'}
      className={styles.wrapper}
    >
      {!isEmpty(socialMediaList) && (
        <Box direction="column" className={styles.innerContainer}>
          <AText
            breed="BU"
            size="m"
            color="footer_txt_2"
            className={styles.title}
          >
            {t('footer.navigation.socialMedia')}
          </AText>
          <Box className={styles.socialMedia} gap="m" wrap={true}>
            {socialMediaList.map(({ icon, link, label }) => {
              return (
                <Box
                  key={icon}
                  component={LocalizedLink}
                  to={link}
                  target="_blank"
                  onClick={() =>
                    logAction(LOG_ACTIONS.SOCIAL_CLICK, {
                      location: ACTION_LOCATIONS.FOOTER,
                      label
                    })
                  }
                >
                  <img
                    src={icon}
                    key={icon}
                    width={isDesktop ? '32px' : '40px'}
                    height={isDesktop ? '32px' : '40px'}
                    alt={label}
                  />
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
};
