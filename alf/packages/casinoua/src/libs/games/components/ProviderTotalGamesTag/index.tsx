import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const ProviderTotalGamesTag = ({ totalGames }: { totalGames: number }) => {
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.background} />
      <Box padding="xs 0 xs xs" align="center" gap="xxs">
        <AText
          className={styles.label}
          color="txt_color_4"
          align="center"
          breed="BU"
          size="xs"
        >
          {totalGames}
        </AText>
        <Icon
          size="2xs"
          name="icons/general/right_s"
          color="btn_quaternary_color_3"
          className={styles.icon}
        />
      </Box>
    </Box>
  );
};

export default ProviderTotalGamesTag;
