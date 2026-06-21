import { Box } from '@alf/uikit';
import { FixedChatButton } from '@namespace/chats';

import styles from './index.module.css';

const Support = ({ 'data-role': dataRole = '' }) => {
  return (
    <Box
      align="center"
      justify="center"
      className={styles.supportContainer}
      data-role={`${dataRole}-support-wrapper`}
      gap="ms"
    >
      <FixedChatButton />
    </Box>
  );
};

export default Support;
