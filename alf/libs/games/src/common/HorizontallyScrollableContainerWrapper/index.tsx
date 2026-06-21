import { ForwardedRef, forwardRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const HorizontallyScrollableContainerWrapper = forwardRef(
  (
    {
      children,
      dataRolePrefix,
      className
    }: {
      children: React.ReactNode;
      dataRolePrefix?: string;
      className?: string;
    },
    collectionsScrollableContainerRef: ForwardedRef<HTMLDivElement>
  ) => {
    return (
      <Box
        className={clsx([styles.defaultScrollableCarousel, className])}
        data-role={`${dataRolePrefix ? `${dataRolePrefix}-` : ''}mobile-carousel`}
        ref={collectionsScrollableContainerRef}
      >
        {children}
      </Box>
    );
  }
);
