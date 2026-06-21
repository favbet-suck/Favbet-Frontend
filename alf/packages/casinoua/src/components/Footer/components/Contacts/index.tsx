import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOpenChat, useOpenTelegramChatBot } from '@namespace/chats';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const Contacts = () => {
  const { t } = useI18n();
  const { openChat } = useOpenChat();
  const {
    isShowPhoneInFooterContactSection = true,
    isAddUserIdToSupportEmailAsSubject = false
  } = useOtherSettings();
  const { openTelegramChatBot } = useOpenTelegramChatBot();
  const isLoggedIn = useIsLoggedIn();
  const userId = useUserStore('id');

  const emailHref =
    isLoggedIn && isAddUserIdToSupportEmailAsSubject
      ? `support@casino.ua?subject=User ID: ${userId}`
      : 'support@casino.ua';

  return (
    <Box direction="column" flex="1" className={styles.contactsWrapper}>
      <AText breed="BU" size="l" color="footer_txt_2">
        {t('footer.navigation.contacts')}
      </AText>

      <Box className={styles.contactsBlock}>
        {/* TODO: temporary solution to not display the number before the release (after 09/09/24 you can remove this check) */}
        {isShowPhoneInFooterContactSection && (
          <Box
            className={clsx([styles.contactsItem, styles.contactsItemSchedule])}
          >
            <AText
              component="a"
              href={`tel:${t('footer.contacts.number')}`}
              size="xl"
              breed="R"
              color="footer_bg_color_4"
              className={styles.contactsItem}
            >
              <Icon
                name="icons/general/phone"
                color="footer_bg_color_4"
                size="m"
              />
              {t('footer.contacts.number')}
            </AText>

            <AText
              size="s"
              breed="R"
              color="footer_txt_1"
              className={clsx([styles.contactsItem])}
            >
              {t('footer.contacts.workSchedule')}
            </AText>
          </Box>
        )}

        <AText
          component="a"
          href={`mailto:${emailHref}`}
          size="xl"
          breed="R"
          color="footer_bg_color_4"
          className={styles.contactsItem}
        >
          <Icon name="icons/general/mail" color="footer_bg_color_4" size="m" />
          support@casino.ua
        </AText>
      </Box>

      <AText
        breed="BU"
        size="l"
        color="footer_txt_2"
        className={styles.supportTitle}
      >
        {t('footer.navigation.support')}
      </AText>

      <Box
        gap="s"
        align="center"
        onClick={openTelegramChatBot}
        className={clsx([styles.support, styles.telegramSupport])}
      >
        <Icon
          className={styles.telegramIcon}
          name="icons/general/telegram"
          color="footer_bg_color_4"
          size="xl"
        />
        <AText breed="BU" size="m" color="footer_bg_color_4">
          {t('footer.navigation.telegramchat')}
        </AText>
      </Box>

      <Box gap="s" align="center" onClick={openChat} className={styles.support}>
        <Icon
          className={styles.wechatIcon}
          name="icons/general/wechat"
          color="footer_bg_color_4"
          size="xl"
        />
        <AText breed="BU" size="m" color="footer_bg_color_4">
          {t('footer.navigation.liveChat')}
        </AText>
      </Box>
    </Box>
  );
};

export default Contacts;
