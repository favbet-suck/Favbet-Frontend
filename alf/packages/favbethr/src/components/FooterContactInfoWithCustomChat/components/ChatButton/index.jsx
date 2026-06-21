import { AText, Box } from '@alf/uikit';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

const ChatButton = ({ toggleChat }) => {
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  return (
    <Box onClick={toggleChat} className={styles.chatButtonContainer}>
      <img
        src={`/minio/footer/contact/support_hr${selectedColorMode === 'dark' ? '_dark' : ''}.svg`}
        alt=""
        className={styles.chatIcon}
      />
      <AText className={styles.chatButton}>24/7 Support Chat</AText>
    </Box>
  );
};

export default ChatButton;
