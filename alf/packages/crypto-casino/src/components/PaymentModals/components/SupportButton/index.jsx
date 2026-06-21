import { AText, Box } from '@alf/uikit';
import { useOpenChat } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const SupportButton = () => {
  const { t } = useI18n();

  const { openChat } = useOpenChat();

  return (
    <Box
      gap="m"
      padding="s"
      align="center"
      justify="center"
      onClick={openChat}
      className={styles.container}
    >
      <AText size="s" color="input_help_txt">
        {t('web.payment.supportButton.title')}
      </AText>
      <Box gap="s">
        <Icon
          size="s"
          color="txt_link"
          name="icons/user_menu/person_feedback"
        />
        <AText size="s" color="txt_link">
          {t('web.payment.supportButton.subtitle')}
        </AText>
      </Box>
    </Box>
  );
};
