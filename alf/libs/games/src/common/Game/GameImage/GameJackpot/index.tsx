import React, { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { Icon } from '@namespace/icons2';
import { addSpacesToJackpotAmount } from '../../../../utils';
import { IGameJackpotProps } from './types';

import styles from './index.module.css';

const GameJackpot: React.FC<IGameJackpotProps> = ({
  gameJackpot,
  jackpotCurrency
}) => {
  const [settings]: [{ siteConfig?: { defaultJackpotCurrency?: string } }] =
    useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { defaultJackpotCurrency = '' } = siteConfig;
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(
    jackpotCurrency || defaultJackpotCurrency
  );
  const formattedJackpot = addSpacesToJackpotAmount(gameJackpot.toFixed(0));

  return (
    <Box className={styles.jackpotWrapper} data-role="game-jackpot-wrapper">
      <Box
        className={styles.jackpotIcon}
        align="center"
        justify="center"
        data-role="game-jackpot-icon"
      >
        <Icon name="icons/casino/item/jackpot" color="txt_color_4" size="m" />
      </Box>
      <Box
        className={styles.jackpotTextWrapper}
        align="center"
        justify="center"
        data-role="game-jackpot-text-wrapper"
      >
        <Box className={styles.jackpotTextBg} data-role="game-jackpot-bg" />
        <AText
          color="txt_color_4"
          breed="RU"
          size="m"
          className={styles.jackpotText}
          data-role="game-jackpot-text"
        >
          {`${formattedJackpot} ${currencySymbol}`}
        </AText>
      </Box>
    </Box>
  );
};

export default GameJackpot;
