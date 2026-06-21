import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

export const TopGamesNumber = ({ text }: { text: number }) => {
  return (
    <Box>
      <AText breed="R" className={styles.strokeText}>
        {text}
      </AText>
    </Box>
  );
};
