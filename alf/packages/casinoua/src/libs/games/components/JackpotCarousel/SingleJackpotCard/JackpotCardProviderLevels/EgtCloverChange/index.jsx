import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { JackpotCounterItem } from '../JackpotCounterItem';

import styles from './index.module.css';

export const EgtCloverChangeJpProviderLevels = ({
  jackpotLevels,
  currency
}) => {
  const { c } = useI18n();

  return (
    <Box align="center" direction="column" gap="xs">
      <Box className={styles.egtCloverLvl1} align="center">
        <Box
          align="baseline"
          gap="xs"
          justify="center"
          className={styles.egtCloverLvl1AmountCurrency}
        >
          <AText
            className={styles.egtCloverLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[0]?.currentWin} />
          </AText>
          <AText
            className={styles.egtCloverLvl1Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.egtCloverLvl2} align="center">
        <Box
          align="baseline"
          gap="xs"
          justify="center"
          className={styles.egtCloverLvl2AmountCurrency}
        >
          <AText
            className={styles.egtCloverLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            <JackpotCounterItem jackpotAmount={jackpotLevels[1]?.currentWin} />
          </AText>
          <AText
            className={styles.egtCloverLvl2Text}
            breed="BU"
            color="txt_color_1"
            align="center"
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
      <Box className={styles.egtCloverLvl3And4Wrapper} align="center">
        <Box className={styles.egtCloverLvl3} align="center">
          <Box
            align="baseline"
            gap="xs"
            justify="center"
            className={styles.egtCloverLvl3AmountCurrency}
          >
            <AText
              className={styles.egtCloverLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[2]?.currentWin}
              />
            </AText>
            <AText
              className={styles.egtCloverLvl3Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              {c.formatCurrencySymbol(currency)}
            </AText>
          </Box>
        </Box>
        <Box className={styles.egtCloverLvl4} align="center">
          <Box
            align="baseline"
            gap="xs"
            justify="center"
            className={styles.egtCloverLvl4AmountCurrency}
          >
            <AText
              className={styles.egtCloverLvl4Text}
              breed="BU"
              color="txt_color_1"
              align="center"
            >
              <JackpotCounterItem
                jackpotAmount={jackpotLevels[3]?.currentWin}
              />
            </AText>
            <AText
              className={styles.egtCloverLvl4Text}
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
