import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const PatePlayRegalJpProviderLevels = ({ jackpotLevels, currency }) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.regalLvl1} align="center">
        <Box
          align="baseline"
          gap="xs"
          justify="center"
          className={styles.regalLvl1AmountCurrency}
        >
          <AText
            className={styles.regalLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.regalLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.regalLvl2} align="center">
        <Box
          align="baseline"
          gap="xs"
          justify="center"
          className={styles.regalLvl2AmountCurrency}
        >
          <AText
            className={styles.regalLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.regalLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.regalLvl3And4Wrapper} align="center">
        <Box className={styles.regalLvl3} align="center">
          <Box
            align="baseline"
            gap="xs"
            justify="center"
            className={styles.regalLvl3AmountCurrency}
          >
            <AText
              className={styles.regalLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[2]?.currentWin}
              />
            </AText>
            <AText
              className={styles.regalLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
        <Box className={styles.regalLvl4} align="center">
          <Box
            align="baseline"
            gap="xxs"
            justify="center"
            className={styles.regalLvl4AmountCurrency}
          >
            <AText
              className={styles.regalLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[3]?.currentWin}
              />
            </AText>
            <AText
              className={styles.regalLvl4Text}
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
