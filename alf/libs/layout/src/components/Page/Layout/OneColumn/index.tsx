import React, { useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { SCROLLABLE_COLUMN } from '../../../../constants';
import { ColumnContent } from '../common/ColumnContent';

import styles from '../index.module.css';

export const OneColumn = (): React.ReactElement => {
  const { page } = useContext<{
    page: {
      layout: {
        type: string;
        columns: string[][];
        columnsWithIndependentScroll: boolean[];
      };
    };
  }>(PageContext);
  const { layout } = page;
  const { columns = [], columnsWithIndependentScroll } = layout || {};
  const isScrollable = columnsWithIndependentScroll?.[0] || false;

  return (
    <Box
      className={clsx([
        styles.column,
        styles.oneColumnWrapper,
        isScrollable && `${styles.scrollableColumn} ${SCROLLABLE_COLUMN}`
      ])}
      direction="column"
    >
      <ColumnContent column={columns[0]} isScrollable={isScrollable} />
    </Box>
  );
};
