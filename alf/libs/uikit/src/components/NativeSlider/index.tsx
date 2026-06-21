import { RefObject } from 'react';
import clsx from 'clsx';
import { Box } from '../Box';

import styles from './index.module.css';

type AlignOptions = 'center' | 'start' | 'end' | 'baseline';
type GapOptions = 's' | 'xxs' | 'xs' | 'm' | 'ms' | 'l' | 'xl' | 'xxl' | 'xxxl';

interface NativeSliderProps {
  className?: string;
  children?: React.ReactNode;
  'data-role'?: string;
  align?: AlignOptions;
  gap?: GapOptions;
  sliderRef?: RefObject<HTMLElement | null>;
}

export const NativeSlider: React.FC<NativeSliderProps> = ({
  className,
  children,
  'data-role': dataRole,
  align,
  gap,
  sliderRef
}) => {
  return (
    <Box
      data-role={dataRole}
      className={clsx([styles.wrapper, className])}
      align={align}
      gap={gap}
      ref={sliderRef}
    >
      {children}
    </Box>
  );
};
