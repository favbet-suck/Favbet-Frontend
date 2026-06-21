import clsx from 'clsx';
import { Box, ProgressBar } from '@alf/uikit';
import { PROGRESS_BAR_STATES_COLORS } from '../../constants';
import { ProgressTitle } from './components/ProgressTitle';

import styles from './index.module.css';

export const WagerProgressBar = ({
  bonus,
  className = '',
  status,
  isWagerEnabled,
  containerColor = 'po_line_1',
  classNames = {},
  isBonusDetails,
  ...props
}) => {
  const { outputBetTotal, outputMaxTotal } = bonus;
  const { progressBar } = classNames;

  if (!isWagerEnabled) {
    return null;
  }

  return (
    <Box
      justify="center"
      align="center"
      direction="column"
      className={clsx([styles[status], styles.progressBarWrapper, className])}
    >
      <ProgressTitle
        bonus={bonus}
        status={status}
        isBonusDetails={isBonusDetails}
      />
      <ProgressBar
        {...props}
        isBonusDetails={isBonusDetails}
        currentValue={Number(outputBetTotal)}
        totalValue={Number(outputMaxTotal)}
        progressColor={PROGRESS_BAR_STATES_COLORS[status]}
        containerColor={containerColor}
        classNames={{
          progressBarContainerClassName: styles.progressBarContainerClassName,
          containerClassName: clsx([
            isBonusDetails
              ? styles.wageringProgressBarOnBonusDetails
              : styles.wageringProgressBar,
            styles[status],
            progressBar
          ])
        }}
      />
    </Box>
  );
};

export default WagerProgressBar;
