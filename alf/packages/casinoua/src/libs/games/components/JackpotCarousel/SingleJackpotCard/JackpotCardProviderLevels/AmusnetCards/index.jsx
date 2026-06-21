import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const AmusnetCardsJpProviderLevels = ({ jackpotLevels, currency }) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.amusnetCardsLvl1} align="center" justify="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.amusnetCardsLvl1AmountCurrency}
        >
          <AText
            className={styles.amusnetCardsLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.amusnetCardsLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.amusnetCardsLvl2} align="center" justify="center">
        <Box
          align="baseline"
          gap="s"
          justify="center"
          className={styles.amusnetCardsLvl2AmountCurrency}
        >
          <AText
            className={styles.amusnetCardsLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.amusnetCardsLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.amusnetCardsLvl3And4Wrapper} align="center">
        <Box className={styles.amusnetCardsLvl3} align="center">
          <Box
            align="baseline"
            gap="s"
            justify="center"
            className={styles.amusnetCardsLvl3AmountCurrency}
          >
            <AText
              className={styles.amusnetCardsLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[2]?.currentWin}
              />
            </AText>
            <AText
              className={styles.amusnetCardsLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
        <Box className={styles.amusnetCardsLvl4} align="center">
          <Box
            align="baseline"
            gap="s"
            justify="center"
            className={styles.amusnetCardsLvl4AmountCurrency}
          >
            <AText
              className={styles.amusnetCardsLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[3]?.currentWin}
              />
            </AText>
            <AText
              className={styles.amusnetCardsLvl4Text}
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
