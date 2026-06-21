import { AText, Box, Button } from '@alf/uikit';
import { useOpenChat, useSupport } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const UserStatusComponent = () => {
  const { t } = useI18n();
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);

  return (
    <Box
      gap="m"
      direction="column"
      align="center"
      justify="center"
      className={styles.wrapper}
    >
      <Image height={100} width={100} name="general/stop" />
      <AText size="3xl" align="center" breed="BU" color="txt_color_4">
        {t('userStatus.text')}
      </AText>
      <Button
        className={styles.button}
        onClick={openChat}
        isNextButton={true}
        size="xl"
      >
        {t('web.promo.blocked.button')}
      </Button>
    </Box>
  );
};

export default UserStatusComponent;
