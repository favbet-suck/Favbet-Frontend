import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const ChatButton = ({ toggleChat }) => {
  const { isDesktop } = useDeviceStore();

  return (
    <Box
      onClick={toggleChat}
      className={styles.chatButton}
      data-role="header-chat-icon"
    >
      <Icon
        size={isDesktop ? 'xl' : 'l'}
        name="icons/general/state/support-sender"
        color="header_txt_1"
      />
    </Box>
  );
};

export default ChatButton;
