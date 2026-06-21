import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const AmusnetEQJpProviderLevels = ({ jackpotLevels, currency }) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.amusnetEqLvl1} align="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.amusnetEqLvl1AmountCurrency}
        >
          <AText
            className={styles.amusnetEqLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.amusnetEqLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.amusnetEqLvl2} align="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.amusnetEqLvl2AmountCurrency}
        >
          <AText
            className={styles.amusnetEqLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.amusnetEqLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.amusnetEqLvl3And4Wrapper} align="center">
        <Box className={styles.amusnetEqLvl3} align="center">
          <Box
            align="baseline"
            justify="center"
            className={styles.amusnetEqLvl3AmountCurrency}
          >
            <AText
              className={styles.amusnetEqLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[2]?.currentWin}
              />
            </AText>
            <AText
              className={styles.amusnetEqLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
        <Box className={styles.amusnetEqLvl4} align="center">
          <Box
            align="baseline"
            justify="center"
            className={styles.amusnetEqLvl4AmountCurrency}
          >
            <AText
              className={styles.amusnetEqLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[3]?.currentWin}
              />
            </AText>
            <AText
              className={styles.amusnetEqLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
