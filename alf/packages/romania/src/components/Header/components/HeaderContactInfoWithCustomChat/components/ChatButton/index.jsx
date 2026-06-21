import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const ChatButton = () => {
  const isLoggedIn = useIsLoggedIn();

  return (
    <Box
      onClick={window.ShowSupport}
      className={isLoggedIn ? styles.chatButton : styles.guestChatButton}
      data-role="header-chat-icon"
    >
      <Icon name="icons/user_menu/support_ro" className={styles.chatIcon} />
    </Box>
  );
};

export default ChatButton;
