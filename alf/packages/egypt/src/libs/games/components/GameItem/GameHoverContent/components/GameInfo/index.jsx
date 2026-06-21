import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const GameInfo = ({ game, className = '' }) => {
  const { gameName, providerName } = game;

  return (
    <Box className={className} direction="column">
      <AText breed="B" size="s" color="txt_color_1" className={styles.ellipsis}>
        {gameName}
      </AText>
      <Box padding="xxs 0 0 0">
        <AText breed="R" size="s" color="txt_color_1">
          {providerName}
        </AText>
      </Box>
    </Box>
  );
};
