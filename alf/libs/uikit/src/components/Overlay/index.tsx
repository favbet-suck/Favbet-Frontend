import { FC, MouseEvent, ReactNode, RefObject } from 'react';
import { Box } from '../Box';

import styles from './index.module.css';

interface ClassNames {
  wrapperClass?: string;
  contentClass?: string;
}

interface OverlayProps {
  children?: ReactNode;
  classNames?: ClassNames;
  onClick?: (e?: MouseEvent) => void;
  wrapperRef?: RefObject<HTMLElement | null>;
}

export const Overlay: FC<OverlayProps> = ({
  children,
  classNames = {},
  onClick = () => {},
  wrapperRef
}) => {
  const { wrapperClass = '', contentClass = '' } = classNames;

  return (
    <Box
      className={`${styles.overlay} ${wrapperClass}`}
      onClick={onClick}
      ref={wrapperRef}
    >
      {children && (
        <Box
          align="center"
          justify="center"
          className={`${styles.content} ${contentClass}`}
        >
          {children}
        </Box>
      )}
    </Box>
  );
};
