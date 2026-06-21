import { AText, Box } from '@alf/uikit';
import { SupportChat } from '@namespace/chats';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { useColorScheme } from '@namespace/themes';
import ChatButton from './components/ChatButton';

import styles from './index.module.css';

const FooterContactInfoWithCustomChat = ({ id }) => {
  const { config } = useConfig(id);
  const { t } = useI18n();
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  return (
    <Box direction="column" className={styles.wrapper}>
      <Box className={styles.footerContacts}>
        <AText
          color="footer_txt_2"
          breed="BU"
          className={styles.footerContactsTitle}
          size="l"
        >
          {t('web.footer.contacts.title')}
        </AText>
        <Box component="ul" className={styles.footerContactsList}>
          <Box component="li" className={styles.footerContactsItem}>
            <Box
              className={styles.contactLinkContainer}
              component="a"
              href="tel:016286668"
              align="center"
            >
              <img
                src={`/minio/footer/contact/call${selectedColorMode === 'dark' ? '_dark' : ''}.svg`}
                alt=""
                className={styles.contactLinkImg}
              />
              <AText className={styles.contactLink}>01 6286 668</AText>
            </Box>
          </Box>
          <Box component="li" className={styles.footerContactsItem}>
            <Box
              className={styles.contactLinkContainer}
              component="a"
              align="center"
              href="mailto:podrska@favbet.hr"
            >
              <img
                src={`/minio/footer/contact/mail${selectedColorMode === 'dark' ? '_dark' : ''}.svg`}
                alt=""
                className={styles.contactLinkImg}
              />
              <AText className={styles.contactLink}>podrska@favbet.hr</AText>
            </Box>
          </Box>
          <Box component="li" className={styles.footerContactsItem}>
            <Box
              className={styles.contactLinkContainer}
              component="a"
              align="center"
              href="https://m.me/favbet.hr"
            >
              <img
                src={`/minio/footer/contact/messenger${selectedColorMode === 'dark' ? '_dark' : ''}.svg`}
                alt=""
                className={styles.contactLinkImg}
              />
              <AText className={styles.contactLink}>Facebook Messenger</AText>
            </Box>
          </Box>
          <Box component="li" className={styles.footerContactsItem}>
            <SupportChat
              buttonClassName={styles.chatButton}
              ChatButton={ChatButton}
            />
          </Box>
        </Box>
      </Box>
      <HTMLSnippet snippetId={config?.footerSocialSnippetId} />
    </Box>
  );
};

export default FooterContactInfoWithCustomChat;
