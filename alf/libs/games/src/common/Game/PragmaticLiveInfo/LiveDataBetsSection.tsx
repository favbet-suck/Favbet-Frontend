import React from 'react';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { LiveDataBetsSectionProps } from './types';
import { useLiveDataPreparedFormattedBetsString } from './useLiveDataPreparedFormattedBetsString';

import styles from './index.module.css';

export const LiveDataBetsSection = ({
  minBet,
  maxBet,
  isGameCardMinimised,
  currencySymbol
}: LiveDataBetsSectionProps) => {
  const preparedFormattedBetsString = useLiveDataPreparedFormattedBetsString({
    minBet,
    maxBet,
    isGameCardMinimised,
    currencySymbol
  });
  return (
    <Box className={styles.liveDataItem} data-role="game-bets-container">
      <Box
        className={styles.liveDataIconWrapper}
        data-role="game-bets-icon-wrapper"
      >
        <Icon
          size={isGameCardMinimised ? 'xs' : 's'}
          name="icons/general/state/stake-sum1"
          color="txt_color_4"
          data-role="game-bets-icon"
        />
      </Box>
      <AText
        color="txt_color_4"
        breed="R"
        size={isGameCardMinimised ? 'xs' : 's'}
        data-role="game-bets-text"
      >
        {preparedFormattedBetsString}
      </AText>
    </Box>
  );
};
