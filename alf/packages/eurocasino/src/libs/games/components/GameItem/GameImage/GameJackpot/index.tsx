import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { addSpacesToJackpotAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const GameJackpot = ({ gameJackpot }: { gameJackpot: number }) => {
  const { c } = useI18n();
  const [settings]: [{ siteConfig?: { defaultJackpotCurrency?: string } }] =
    useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { defaultJackpotCurrency = '' } = siteConfig;
  const formattedJackpot = addSpacesToJackpotAmount(gameJackpot?.toFixed(0));

  return (
    <Box className={styles.jackpotWrapper} align="center" justify="center">
      <Box className={styles.bg} />
      <Box align="center" justify="center" right="xs">
        <Icon
          name="icons/casino/item/jackpot"
          color="accent_color_1"
          size="s"
        />
      </Box>
      <AText
        color="accent_color_1"
        breed="B"
        size="s"
        className={styles.jackpotText}
      >
        {`${formattedJackpot} ${c.formatCurrencySymbol(defaultJackpotCurrency)}`}
      </AText>
    </Box>
  );
};

export default GameJackpot;
