import { useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { SCROLLABLE_COLUMN } from '../../../../constants';
import { ColumnContent } from './ColumnContent';

import styles from '../index.module.css';

export type MultiColumnContentProps = {
  columns: string[][];
  columnClassName?: string;
  scrollableColumns?: boolean[];
};

export const MultiColumnContent = ({
  columns,
  columnClassName,
  scrollableColumns
}: MultiColumnContentProps) => {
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
  const { type = '', columnsWithIndependentScroll } = layout || {};
  const scrollColumns = scrollableColumns || columnsWithIndependentScroll;

  return (
    <>
      {columns.map((column, index: number) => {
        const isScrollable = scrollColumns?.[index];
        const columnCls = clsx(
          columnClassName,
          isScrollable && `${styles.scrollableColumn} ${SCROLLABLE_COLUMN}`
        );
        const key = `${type}-${index}`;

        return (
          <Box key={key} className={columnCls} direction="column">
            <ColumnContent column={column} isScrollable={isScrollable} />
          </Box>
        );
      })}
    </>
  );
};
