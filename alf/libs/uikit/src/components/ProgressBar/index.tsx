import { FC, useMemo } from 'react';
import clsx from 'clsx';

import styles from './index.module.css';

interface ClassNames {
  progressBarContainerClassName?: string;
  containerClassName?: string;
}

interface ProgressBarProps {
  currentValue: number;
  totalValue: number;
  containerColor?: string;
  progressOpacity?: number;
  progressColor?: string;
  isReversed?: boolean;
  classNames?: ClassNames;
}

export const ProgressBar: FC<ProgressBarProps> = ({
  currentValue,
  totalValue,
  containerColor = 'po_bg_color_2',
  progressOpacity = 1,
  progressColor = '',
  isReversed = false,
  classNames = {}
}) => {
  const { progressBarContainerClassName = '', containerClassName = '' } =
    classNames;

  const valuePercent = useMemo(() => {
    if (totalValue <= 0) {
      return 0;
    }
    const percent = Math.floor((currentValue / totalValue) * 100);
    return Math.min(100, Math.max(0, percent));
  }, [currentValue, totalValue]);

  return (
    <div
      className={clsx(styles.container, containerClassName)}
      data-role="progress-bar"
    >
      <div
        className={clsx(
          styles.progressBarContainer,
          progressBarContainerClassName,
          isReversed && styles.reversed
        )}
        style={{ backgroundColor: `var(--${containerColor})` }}
        data-role="progress-bar-container"
      >
        <div
          className={styles.progressBar}
          style={{
            opacity: progressOpacity,
            width: `${valuePercent >= 100 ? 100 : valuePercent}%`,
            backgroundColor: `var(--${progressColor})`
          }}
          data-role="progress-bar-value"
          data-testid="progress-bar-value"
        />
      </div>
    </div>
  );
};
