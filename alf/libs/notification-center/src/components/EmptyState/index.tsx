import { ReactNode } from 'react';
import clsx from 'clsx';
import { EmptyState as EmptyStateBase } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const EmptyState = ({
  image,
  imgName,
  imgSize,
  className,
  classNames
}: {
  image?: ReactNode;
  imgName?: string;
  imgSize?: number;
  className?: string;
  classNames?: Record<string, string>;
}) => {
  const { t } = useI18n();

  const {
    containerClassName,
    textClassName,
    subTextClassName,
    imageClassName
  } = classNames || {};

  return (
    <EmptyStateBase
      image={image}
      imgName={imgName}
      imgSize={imgSize}
      text={t('web.notifications.nonotifications.1')}
      subText={t('web.notifications.nonotifications.2')}
      className={className}
      classNames={{
        containerClassName: clsx(styles.container, containerClassName),
        textClassName: clsx(styles.text, textClassName),
        subTextClassName: clsx(styles.subText, subTextClassName),
        imageClassName
      }}
    />
  );
};
