import { AText, Box } from '@alf/uikit';
import { useOpenChat, useOpenTelegramChatBot } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const Support = () => {
  const { t } = useI18n();
  const { openChat } = useOpenChat();
  const { openTelegramChatBot } = useOpenTelegramChatBot();

  return (
    <Box direction="column" gap="mxxs" className={styles.supportColumn}>
      <AText breed="B" color="footer_txt_2" className={styles.supportTitle}>
        {t('footer.navigation.support')}
      </AText>
      <Box gap="s" direction="column">
        <AText
          breed="R"
          color="footer_txt_1"
          className={styles.supportItem}
          onClick={openTelegramChatBot}
          breakWord="keep-all"
        >
          <Icon name="icons/general/telegram" color="footer_txt_1" size="s" />
          {t('footer.navigation.telegramchat')}
        </AText>
        <Box>
          <AText
            breed="R"
            color="footer_txt_1"
            className={styles.supportItem}
            onClick={openChat}
            breakWord="keep-all"
          >
            <Icon name="icons/general/wechat" color="footer_txt_1" size="s" />
            {t('footer.navigation.liveChat')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default Support;
