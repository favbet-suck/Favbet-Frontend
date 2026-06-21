import { Box } from '@alf/uikit';
import { EventOdds } from '../../common/EventOdds/EventOdds';
import { StepLabel } from '../../common/StepLabel/StepLabel';
import type { EventOdd, EventOddsChange } from '../../types';

import styles from './index.module.css';

type EventOddsStepProps = {
  eventOdds: EventOdd[];
  onChange: (change: EventOddsChange) => void;
  onCalculate: () => void;
  onDelete: () => void;
  isDisableCalcButton: boolean;
  isShowOddsError: boolean;
};

export const EventOddsStep = ({
  eventOdds,
  onChange,
  onCalculate,
  onDelete,
  isDisableCalcButton,
  isShowOddsError
}: EventOddsStepProps) => (
  <Box
    data-role="system-bet-calc-step-2"
    direction="column"
    margin="l 0 0 0"
    className={styles.wrapper}
  >
    <StepLabel labelText="2" text="step2.label" />
    <EventOdds
      eventOdds={eventOdds}
      onChange={onChange}
      onDelete={onDelete}
      onCalculate={onCalculate}
      isDisableCalcButton={isDisableCalcButton}
      isShowOddsError={isShowOddsError}
    />
  </Box>
);
