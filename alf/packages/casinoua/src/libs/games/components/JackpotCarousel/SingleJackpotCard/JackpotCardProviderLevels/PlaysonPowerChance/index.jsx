import { AText, Box } from '@alf/uikit';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const PlaysonPowerChanceJpProviderLevels = ({ jackpotLevels }) => {
  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.powerChanceLvl1} align="center" justify="center">
        <Box
          align="baseline"
          justify="center"
          className={styles.powerChanceLvl1AmountCurrency}
        >
          <AText
            className={styles.powerChanceLvl1Text}
            breed="BU"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
