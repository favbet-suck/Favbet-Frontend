import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const EndorphinaRtpJpProviderLevels = ({ jackpotLevels, currency }) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.endorphinaRtpLvl1} align="center" justify="center">
        <Box
          align="baseline"
          justify="center"
          className={styles.endorphinaRtpLvl1AmountCurrency}
        >
          <AText
            className={styles.endorphinaRtpLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.endorphinaRtpLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.endorphinaRtpLvl2} align="center">
        <Box
          align="baseline"
          justify="center"
          className={styles.endorphinaRtpLvl2AmountCurrency}
        >
          <AText
            className={styles.endorphinaRtpLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.endorphinaRtpLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.endorphinaRtpLvl3} align="center">
        <Box
          align="baseline"
          justify="center"
          className={styles.endorphinaRtpLvl3AmountCurrency}
        >
          <AText
            className={styles.endorphinaRtpLvl3Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[2]?.currentWin} />
          </AText>
          <AText
            className={styles.endorphinaRtpLvl3Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
