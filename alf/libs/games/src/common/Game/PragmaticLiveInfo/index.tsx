import React from 'react';
import { isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useGetCurrencySymbol } from '@namespace/common';
import { Icon } from '@namespace/icons2';
import { useThemeComponents } from '@namespace/themes';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { useGetPragmaticData } from '../../../hooks/useGetPragmaticData';
import { LiveDataBetsSection } from './LiveDataBetsSection';
import { IPragmaticLiveInfoProps } from './types';
import { splitNumber } from './utils';

import styles from './index.module.css';

export const PragmaticLiveInfo: React.FC<IPragmaticLiveInfoProps> = ({
  pragmaticLiveData,
  isGameCardMinimised
}) => {
  const {
    seatsAvailable,
    minBet,
    maxBet,
    seatsTotal,
    currency: currencyFromLiveData
  } = pragmaticLiveData ?? {};
  const { currency } = useActiveWalletFields(['currency']);
  const { defaultCurrency } = useGetPragmaticData();
  const { PragmaticLiveInfo: PartnerPragmaticLiveInfo } = useThemeComponents();
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(
    currencyFromLiveData || currency || defaultCurrency
  );
  if (!seatsAvailable && !minBet && !maxBet) {
    return null;
  }

  if (PartnerPragmaticLiveInfo) {
    return (
      <PartnerPragmaticLiveInfo
        currency={currency}
        defaultCurrency={defaultCurrency}
        pragmaticLiveData={pragmaticLiveData}
        splitNumber={splitNumber}
      />
    );
  }

  return (
    <Box
      className={styles.liveData}
      justify="between"
      data-role="game-live-data-container"
    >
      {minBet && maxBet ? (
        <LiveDataBetsSection
          minBet={minBet}
          maxBet={maxBet}
          isGameCardMinimised={isGameCardMinimised}
          currencySymbol={currencySymbol}
        />
      ) : null}
      {!isNil(seatsAvailable) && (
        <Box
          className={styles.liveDataItem}
          data-role="game-live-data-seats-available-container"
        >
          <Box
            className={styles.liveDataIconWrapper}
            data-role="game-live-data-seats-available-icon-wrapper"
          >
            <Icon
              size={isGameCardMinimised ? 'xs' : 's'}
              color="txt_color_4"
              name="icons/general/state/seats4"
              data-role="game-live-data-seats-available-icon"
            />
          </Box>
          <AText
            color="txt_color_4"
            breed="B"
            size={isGameCardMinimised ? 'xs' : 's'}
            data-role="game-live-data-seats-available-text"
          >
            {seatsAvailable}
            {seatsTotal ? `/${seatsTotal}` : null}
          </AText>
        </Box>
      )}
    </Box>
  );
};
