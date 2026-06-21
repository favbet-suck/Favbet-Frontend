import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type IsTypingProps = {
  agentName: string;
};

export const IsTyping = ({ agentName }: IsTypingProps) => {
  const { t } = useI18n();

  return (
    <Box direction="row" className={styles.isTyping} margin="xs">
      <Box margin="0 xs 0 0">
        <img src="icon.svg" alt="" />
      </Box>
      <AText breed="R" size="xs" color="txt_color_7">
        {t('support.chat.is-typing', [agentName])}
      </AText>
    </Box>
  );
};
