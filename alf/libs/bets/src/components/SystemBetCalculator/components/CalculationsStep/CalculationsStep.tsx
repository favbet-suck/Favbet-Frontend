import { Box } from '@alf/uikit';
import { CalculationsTable } from '../../common/CalculationsTable/CalculationsTable';
import { StepLabel } from '../../common/StepLabel/StepLabel';
import type { EventOdd } from '../../types';

import styles from './index.module.css';

type CalculationsStepProps = {
  systemX: number;
  systemY: number;
  amount: number | string;
  eventOdds: EventOdd[];
};

export const CalculationsStep = ({
  systemX,
  systemY,
  amount,
  eventOdds
}: CalculationsStepProps) => (
  <Box
    data-role="system-bet-calc-step-3"
    direction="column"
    margin="l 0 0 0"
    className={styles.wrapper}
  >
    <StepLabel labelText="3" text="step3.label" />
    <CalculationsTable
      systemX={systemX}
      systemY={systemY}
      amount={amount}
      eventOdds={eventOdds}
    />
  </Box>
);
