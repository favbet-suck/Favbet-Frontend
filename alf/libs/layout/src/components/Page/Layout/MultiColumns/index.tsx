import React, { useContext } from 'react';
import { PageContext } from '@namespace/cms';
import { MultiColumnContent } from '../common/MultiColumnContent';

import styles from '../index.module.css';

type PageContextType = {
  page: {
    layout?: {
      type: string;
      columns: string[][];
    };
    pageConfig?: Record<string, unknown>;
  };
};

export const MultiColumns = () => {
  const { page } = useContext<PageContextType>(PageContext);
  const { layout } = page || {};
  const { columns = [] } = layout || {};

  return (
    <MultiColumnContent columns={columns} columnClassName={styles.column} />
  );
};
