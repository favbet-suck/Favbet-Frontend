import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const PragmaticJackpotPlayJpProviderLevels = ({
  jackpotLevels,
  currency
}) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.jpPlayLvl1} align="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.jpPlayLvl1AmountCurrency}
        >
          <AText
            className={styles.jpPlayLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.jpPlayLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.jpPlayLvl2} align="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.jpPlayLvl2AmountCurrency}
        >
          <AText
            className={styles.jpPlayLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.jpPlayLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.jpPlayLvl3And4Wrapper} align="center">
        <Box className={styles.jpPlayLvl3} align="center">
          <Box
            align="baseline"
            justify="center"
            className={styles.jpPlayLvl3AmountCurrency}
          >
            <AText
              className={styles.jpPlayLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[2]?.currentWin}
              />
            </AText>
            <AText
              className={styles.jpPlayLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
        <Box className={styles.jpPlayLvl4} align="center">
          <Box
            align="baseline"
            justify="center"
            className={styles.jpPlayLvl4AmountCurrency}
          >
            <AText
              className={styles.jpPlayLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[3]?.currentWin}
              />
            </AText>
            <AText
              className={styles.jpPlayLvl4Text}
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
