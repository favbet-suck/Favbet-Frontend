import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

const ProviderTotalGamesTag = ({ totalGames }: { totalGames: number }) => {
  return (
    <Box className={styles.wrapper}>
      <Box align="center" justify="center">
        <AText
          className={styles.label}
          color="txt_color_4"
          align="center"
          breed="BU"
          size="xs"
        >
          {totalGames}
        </AText>
      </Box>
    </Box>
  );
};

export default ProviderTotalGamesTag;
