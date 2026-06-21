import { FC } from 'react';
import clsx from 'clsx';

import styles from './index.module.css';

interface CarouselSkeletProps {
  className?: string;
}

export const CarouselSkelet: FC<CarouselSkeletProps> = ({ className }) => (
  <div className={clsx(styles.skeletBlock, className)} />
);
