import { ReactNode } from 'react';
import { Box } from '@alf/uikit';
import { JackpotBannerFourLevels } from './components/JackpotBannerFourLevels';
import { JackpotBannerOneLevel } from './components/JackpotBannerOneLevel/JackpotBannerOneLevel';
import { JackpotBannerTwoLevels } from './components/JackpotBannerTwoLevels';
import { JackpotSingleLevelBlock } from './components/ProviderJackpotLevels/JackpotSingleLevelBlock';
import { PlaysonJackpotSingleLevelBlock } from './components/ProviderJackpotLevels/PlaysonJackpotSingleLevelBlock';
import { CasinoProviderJackpotProps } from './types';

import styles from './index.module.css';

const ProviderJackpotContainer = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      className={styles.providerJackpotBannerContainer}
      data-role="provider-jackpot-banner-container"
    >
      {children}
    </Box>
  );
};

export const CasinoProviderJackpot = ({
  jackpotLevelsData,
  jackpotIdentifier,
  jackpotLogo
}: CasinoProviderJackpotProps) => {
  if (jackpotLevelsData.length === 1) {
    const { currentWin, currency } = jackpotLevelsData[0];
    return (
      <ProviderJackpotContainer>
        <JackpotBannerOneLevel>
          <PlaysonJackpotSingleLevelBlock
            value={currentWin}
            currency={currency}
            levelIndex={0}
            jackpotIdentifier={jackpotIdentifier}
          />
        </JackpotBannerOneLevel>
      </ProviderJackpotContainer>
    );
  }
  if (jackpotLevelsData?.length === 2) {
    return (
      <ProviderJackpotContainer>
        <JackpotBannerTwoLevels
          logo={jackpotLogo}
          jackpots={jackpotLevelsData.map((jackpotLevelData, index) => (
            <JackpotSingleLevelBlock
              key={jackpotLevelData.currentWin}
              value={jackpotLevelData.currentWin}
              currency={jackpotLevelData.currency}
              levelIndex={index}
              jackpotIdentifier={jackpotIdentifier}
            />
          ))}
        />
      </ProviderJackpotContainer>
    );
  }

  if (jackpotLevelsData?.length === 4) {
    return (
      <ProviderJackpotContainer>
        <JackpotBannerFourLevels
          logo={jackpotLogo}
          jackpots={jackpotLevelsData.map((jackpotLevelData, index) => (
            <JackpotSingleLevelBlock
              key={jackpotLevelData.currentWin}
              value={jackpotLevelData.currentWin}
              currency={jackpotLevelData.currency}
              levelIndex={index}
              jackpotIdentifier={jackpotIdentifier}
            />
          ))}
        />
      </ProviderJackpotContainer>
    );
  }

  return null;
};
