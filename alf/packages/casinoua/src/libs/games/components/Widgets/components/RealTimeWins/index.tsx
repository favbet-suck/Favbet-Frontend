import { Box } from '@alf/uikit';
import { RealTimeWinsList } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import { RealTimeWinsItem } from './RealTimeWinsItem';

type RealTimeWinsProps = {
  casinoType: CasinoTypeUnion;
  delay: number;
};

export const RealTimeWins = ({ casinoType, delay }: RealTimeWinsProps) => {
  return (
    <Box direction="column" align="center">
      <RealTimeWinsList
        casinoType={casinoType}
        delay={delay}
        headerComponent={GamesHeader}
        itemComponent={RealTimeWinsItem}
        sliderItemsLength={26}
      />
    </Box>
  );
};
