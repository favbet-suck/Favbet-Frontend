import { Box, Button } from '@alf/uikit';
import { useOpenTelegramChatBot } from '@namespace/chats';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const HeaderCustomerSupport = () => {
  const { openTelegramChatBot } = useOpenTelegramChatBot();

  return (
    <Box className={styles.wrapper}>
      <Button
        actionType="color3"
        size="xl"
        iconOnly={true}
        iconLeft={
          <Icon
            name="icons/general/chatbubble"
            size="l"
            className={styles.headerCustomIconSize}
          />
        }
        intent="quaternary"
        onClick={window.ShowSupport}
      />
      <Button
        actionType="color3"
        size="xl"
        iconOnly={true}
        iconLeft={
          <Icon
            name="icons/general/telegram"
            size="l"
            className={styles.headerCustomIconSize}
          />
        }
        intent="quaternary"
        onClick={openTelegramChatBot}
      />
    </Box>
  );
};

export default HeaderCustomerSupport;
