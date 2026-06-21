import { memo } from 'react';
import { Box } from '@alf/uikit';
import {
  CasinoTypeUnion,
  SingleJackpotConfigType
} from '@namespace/games/src/types';
import { JackpotByProvider } from '../../JackpotByProvider';

type JackpotsGridItemsProps = {
  jackpots: SingleJackpotConfigType[];
  casinoType: CasinoTypeUnion;
};

// no logic for multiple provider jackpots needed for now, but when the time code will be added here

export const JackpotsGridItems = memo(
  ({ jackpots, casinoType }: JackpotsGridItemsProps) => {
    return (
      <>
        {jackpots.map((jackpot) => (
          <Box key={`${jackpot.providerId}_${jackpot.jackpotCode}`}>
            <JackpotByProvider
              key={`${jackpot.providerId}_${jackpot.jackpotCode}`}
              isProviderPage={true}
              casinoType={casinoType}
              {...jackpot}
            />
          </Box>
        ))}
      </>
    );
  }
);
