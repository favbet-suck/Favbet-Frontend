import React, { useContext } from 'react';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { ColumnContent } from '../common/ColumnContent';
import { MultiColumnContent } from '../common/MultiColumnContent';

import styles from '../index.module.css';

export const TwoColumnOneColumn = (): React.ReactElement => {
  const { page } = useContext<{
    page: {
      layout: {
        type: string;
        columns: string[][];
      };
    };
  }>(PageContext);
  const { layout } = page;
  const { columns = [] } = layout || {};

  return (
    <Box direction="column" className={styles.twoColumnOneColum}>
      <Box className={styles.twoColumn70_30}>
        <MultiColumnContent
          columns={columns.slice(0, 2)}
          columnClassName={styles.column}
        />
      </Box>
      <Box direction="column" className={styles.oneColumn}>
        <ColumnContent column={columns[2]} />
      </Box>
    </Box>
  );
};
