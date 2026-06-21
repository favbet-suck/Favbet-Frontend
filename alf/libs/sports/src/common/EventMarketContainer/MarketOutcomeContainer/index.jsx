import { memo } from 'react';
import { clsx } from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

const MarketOutcomeContainer = ({
  'data-role': dataRole,
  classNames = {},
  styles: inlineStyles,
  value,
  lineView
}) => {
  const { outcomeContainerClassName = '', outcomeMainClassName = '' } =
    classNames;

  return (
    <Box
      data-role={dataRole}
      className={clsx(styles.outcomeContainer, outcomeContainerClassName)}
      style={inlineStyles}
    >
      <Box
        className={clsx(
          styles.outcomeMain,
          lineView && styles[lineView],
          outcomeMainClassName
        )}
      >
        {value}
      </Box>
    </Box>
  );
};

export default memo(MarketOutcomeContainer);
