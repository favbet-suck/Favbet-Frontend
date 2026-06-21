import { FC, forwardRef, memo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { SlideProps } from './types';

import styles from './index.module.css';

export const Slide: FC<SlideProps> = memo(
  forwardRef<HTMLElement, SlideProps>(
    (
      { id, icon, name, isSelected, inactive, width, className, onClick },
      ref
    ) => {
      return (
        <Box
          ref={ref}
          key={id}
          align="center"
          justify="center"
          direction="column"
          className={clsx([
            styles.slide,
            isSelected && styles.selected,
            className
          ])}
          data-role="slide-element"
          onClick={onClick}
          style={{
            width
          }}
        >
          <img
            className={clsx([styles.img, inactive && styles.inactive])}
            src={icon}
            alt={name}
            draggable={false}
            data-role="slide-image"
          />
        </Box>
      );
    }
  )
);
