import { useContext } from 'react';
import { PageContext } from '@namespace/cms';
import { CustomFooterContent } from '../common/CustomFooterContent';

import styles from '../index.module.css';

type PageContextType = {
  page: {
    layout: {
      type: string;
      columns: string[][];
      columnsWithIndependentScroll: boolean[];
      stickyComponents: string[];
    };
    components: Record<
      string,
      {
        type: string;
        [x: string]: unknown;
      }
    >;
  };
};

export const ColumnsWithCustomFooter = () => {
  const { page } = useContext<PageContextType>(PageContext);
  const { layout } = page || {};
  const { columns = [] } = layout || {};

  return (
    <CustomFooterContent columns={columns} columnClassName={styles.column} />
  );
};
