import { memo } from 'react';
import { pathOr } from 'ramda';
import { Box } from '@alf/uikit';
import { useSportsbookStore } from '../../../../../../store';
import { BettingTip } from '../../../../../../types/bettingTip';
import { OutcomeWithName } from '../../../../../OutcomeWithName';

import styles from './index.module.css';

const Tip = ({
  recommendationText,
  eventId,
  marketId,
  outcomeId
}: BettingTip) => {
  const market = useSportsbookStore(pathOr({}, ['markets', marketId]));

  return (
    <Box direction="column" justify="between" className={styles.tipWrapper}>
      <Box>{recommendationText}</Box>
      <Box align="center" justify="between" className={styles.tipDetails}>
        <OutcomeWithName
          outcomeId={outcomeId}
          market={market}
          lineView="button"
          eventId={String(eventId)}
          increasedOdds="no"
          amplitudeEntryPoint="betting-tips"
        />
      </Box>
    </Box>
  );
};

export default memo(Tip);
