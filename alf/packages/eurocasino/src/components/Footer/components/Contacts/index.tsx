import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const Contacts = () => {
  const { t } = useI18n();
  const {
    isAddUserIdToSupportEmailAsSubject = false,
    isShowPhoneInFooterContactSection = true
  } = useOtherSettings();
  const userId = useUserStore('id');

  const isAuthenticated = useIsLoggedIn();
  const emailHref =
    isAuthenticated && isAddUserIdToSupportEmailAsSubject
      ? `${t('footer.contacts.emailContact')}?subject=User ID: ${userId}`
      : t('footer.contacts.emailContact');

  return (
    <Box className={styles.contactsWrapper}>
      <Box direction="column" gap="mxxs">
        <AText breed="B" color="footer_txt_2" className={styles.contactsTitle}>
          {t('footer.navigation.contacts')}
        </AText>
        <Box gap="s" direction="column">
          {isShowPhoneInFooterContactSection && (
            <AText
              component="a"
              href={`tel:${t('footer.contacts.number')}`}
              breed="R"
              color="footer_txt_1"
              className={styles.contactsItem}
              breakWord="keep-all"
            >
              <Icon name="icons/general/phone" color="footer_txt_1" size="s" />
              {t('footer.contacts.number')}
            </AText>
          )}
          <Box>
            <AText
              component="a"
              href={`mailto:${emailHref}`}
              breed="R"
              color="footer_txt_1"
              className={styles.contactsItem}
              breakWord="keep-all"
            >
              <Icon name="icons/general/mail" color="footer_txt_1" size="s" />
              {t('footer.contacts.emailContact')}
            </AText>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Contacts;
