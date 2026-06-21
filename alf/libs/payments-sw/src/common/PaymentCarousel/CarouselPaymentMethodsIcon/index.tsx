import { FC } from 'react';
import clsx from 'clsx';
import { Image } from '@namespace/icons2';
import { getKeyByServiceId } from '../../../utils/getKeyByServiceId';
import { fallbackIcons } from './fallbackIcons';

import styles from './index.module.css';

interface CarouselPaymentMethodsIconProps {
  icon?: string;
  id?: number;
  className?: string;
  alt?: string;
  inactive?: boolean;
}

export const CarouselPaymentMethodsIcon: FC<
  CarouselPaymentMethodsIconProps
> = ({ icon, id, className = '', alt = '', inactive = false }) => {
  const keyByServiceId = getKeyByServiceId(id);
  if (!icon && !fallbackIcons[keyByServiceId as keyof typeof fallbackIcons]) {
    return null;
  }
  const RenderComponent = icon ? 'img' : Image;

  return (
    // @ts-expect-error waiting till following comp will be re-writed to ts
    <RenderComponent
      src={icon || fallbackIcons[keyByServiceId as keyof typeof fallbackIcons]}
      alt={alt}
      className={clsx([styles.img, inactive && styles.inactive, className])}
      draggable={false}
    />
  );
};
