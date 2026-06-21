import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const ChatButton = ({ toggleChat }) => {
  const { t } = useI18n();

  return (
    <Box
      onClick={toggleChat}
      align="center"
      className={styles.supportChat}
      gap="s"
    >
      <AText size="m" color="po_txt_color_1">
        {t('web.personaloffice.messages.help.btn')}
      </AText>
      <Icon name="icons/user_menu/footer/chart" size="l" color="txt_color_7" />
    </Box>
  );
};

export default ChatButton;
