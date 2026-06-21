import { AText, Box } from '@alf/uikit';
import {
  useOpenChat,
  useOpenTelegramChatBot,
  useSupport
} from '@namespace/chats';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type SupportProps = {
  className?: string;
  hideNeedHelpLabel?: boolean;
  'data-role'?: string;
};

const Support = ({
  className = '',
  hideNeedHelpLabel = false,
  'data-role': dataRole = ''
}: SupportProps) => {
  const { t } = useI18n();
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);
  const { openTelegramChatBot } = useOpenTelegramChatBot();

  const { isHideNeedHelpLabel, customSupportIconPath } = useOtherSettings();

  return (
    <Box
      align="center"
      justify="center"
      className={`${styles.wrapper} ${className}`}
      data-role={`${dataRole}-support-wrapper`}
      gap="ms"
    >
      <Box align="center" gap="s" onClick={openTelegramChatBot}>
        <Box data-role={dataRole && `${dataRole}-support-button`}>
          <Icon
            name="icons/general/telegram"
            color="po_menutxt_color_1"
            size="l"
          />
        </Box>
        <AText
          breed="B"
          size="m"
          color="po_menutxt_color_1"
          data-role={`${dataRole}-support-text`}
        >
          {t('header.submenu.telegramchat')}
        </AText>
      </Box>
      <Box align="center" gap="s" onClick={openChat}>
        <Box data-role={dataRole && `${dataRole}-support-button`}>
          <Icon
            name={customSupportIconPath || 'icons/general/chatbubble'}
            color="po_menutxt_color_1"
            size="l"
          />
        </Box>
        {!hideNeedHelpLabel && !isHideNeedHelpLabel && (
          <AText
            breed="B"
            size="m"
            color="po_menutxt_color_1"
            data-role={`${dataRole}-support-text`}
          >
            {t('header.submenu.needHelp')}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default Support;
