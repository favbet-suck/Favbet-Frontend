import React, { useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useGetThemeConfig } from '@namespace/themes';
import { PrivateContentLoader } from '@namespace/user';
import { MultiColumnContent } from '../common/MultiColumnContent';

import styles from './index.module.css';

export const PersonalOfficeColumns = (): React.ReactElement => {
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
  const { themeClassName = '' } = useGetThemeConfig('PersonalOfficeColumns');

  const { isDesktop } = useDeviceStore();

  return (
    <PrivateContentLoader>
      <Box
        className={clsx([
          styles.personalOffice,
          isDesktop && styles.sidebarColumn,
          themeClassName
        ])}
      >
        <MultiColumnContent columns={columns} columnClassName={styles.column} />
      </Box>
    </PrivateContentLoader>
  );
};
