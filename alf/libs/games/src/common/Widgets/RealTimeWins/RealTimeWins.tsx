import { Box } from '@alf/uikit';
import type { CasinoTypeUnion } from '../../../types';
import GamesSectionHeader from '../../GamesSectionHeader';
import { RealTimeWinsItem } from './RealTimeWinsItem';
import { RealTimeWinsList } from './RealTimeWinsList';

import styles from './index.module.css';

type Props = {
  casinoType: CasinoTypeUnion;
  delay: number;
};

export const RealTimeWins = ({ casinoType, delay }: Props) => {
  return (
    <Box
      direction="column"
      data-role="real-time-wins-section-wrapper"
      className={styles.realTimeWinsWrapper}
    >
      <RealTimeWinsList
        casinoType={casinoType}
        delay={delay}
        headerComponent={GamesSectionHeader}
        // @ts-expect-error todo: fix types
        itemComponent={RealTimeWinsItem}
        classNames={{
          realTimeWinsTitleWrapper: styles.realTimeWinsTitleWrapper
        }}
      />
    </Box>
  );
};
