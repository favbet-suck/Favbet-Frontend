import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type HeaderProps = {
  toggleChat: () => void;
};

export const Header = ({ toggleChat }: HeaderProps) => {
  const { t } = useI18n();
  return (
    <Box
      className={styles.header}
      direction="row"
      justify="between"
      padding="m"
    >
      <Box direction="column">
        <AText breed="B" size="2xl" color="txt_color_4">
          {t('support.chat.header1')}
        </AText>
        <AText breed="R" size="m" color="txt_color_4">
          {t('support.chat.header2')}
        </AText>
      </Box>
      <Box>
        <Icon
          name="icons/general/action/close"
          color="txt_color_4"
          onClick={toggleChat}
        />
      </Box>
    </Box>
  );
};
