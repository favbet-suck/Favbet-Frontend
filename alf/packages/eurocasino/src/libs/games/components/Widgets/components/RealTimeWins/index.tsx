import { useState } from 'react';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { RealTimeWinsListNonRotational } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import Logo from './images/winningNow.png';
import { RealTimeWinsItem } from './RealTimeWinsItem';

type RealTimeWinsProps = {
  casinoType: CasinoTypeUnion;
  delay: number;
};

export const RealTimeWins = ({ casinoType, delay }: RealTimeWinsProps) => {
  const { isDesktop } = useDeviceStore();
  const [isWidgetOn, setIsWidgetOn] = useState(true);

  if (!isWidgetOn) {
    return null;
  }

  return (
    <Box direction="column" align="center">
      <RealTimeWinsListNonRotational
        casinoType={casinoType}
        delay={delay}
        headerComponent={GamesHeader}
        itemComponent={RealTimeWinsItem}
        sliderItemsLength={isDesktop ? 38 : 22}
        turnWidgetOff={() => setIsWidgetOn(false)}
        logo={Logo}
      />
    </Box>
  );
};
