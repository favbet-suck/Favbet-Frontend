import { ComponentType, FC, ReactElement, ReactNode } from 'react';
import clsx from 'clsx';
import { Image } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

interface ClassNames {
  containerClassName?: string;
  textClassName?: string;
  subTextClassName?: string;
  imageClassName?: string;
  homeLinkClassName?: string;
}

interface EmptyStateProps {
  dataRolePrefix?: string;
  text: string | ReactElement;
  subText?: string;
  linkPath?: string;
  linkText?: string;
  className?: string;
  imgName?: string;
  imgSize?: number;
  classNames?: ClassNames;
  image?: string | ReactNode;
  Link?: ComponentType<{
    to: string;
    className?: string;
    children?: ReactNode;
  }>;
}

export const EmptyState: FC<EmptyStateProps> = ({
  dataRolePrefix,
  text,
  subText = '',
  linkPath = '',
  linkText = '',
  className,
  classNames = {},
  image,
  imgName,
  imgSize,
  Link
}) => {
  const renderedImage =
    typeof image === 'string' ? (
      <img
        src={image}
        alt={typeof text === 'string' ? text : ''}
        className={clsx(styles.image, classNames.imageClassName)}
      />
    ) : (
      image || (
        <Image
          name={imgName || 'general/looking_for'}
          width={imgSize || '64px'}
          height={imgSize || '64px'}
          alt={typeof text === 'string' ? text : ''}
          className={clsx(styles.image, classNames.imageClassName)}
        />
      )
    );
  return (
    <Box
      data-role={
        dataRolePrefix
          ? `${dataRolePrefix}empty-state-wrapper`
          : 'empty-state-wrapper'
      }
      className={clsx(styles.wrapper, className)}
    >
      <Box
        align="center"
        justify="center"
        direction="column"
        className={clsx(styles.empty, classNames.containerClassName)}
      >
        {renderedImage}
        <AText
          breed="BU"
          className={clsx(styles.text, classNames.textClassName)}
        >
          {text}
        </AText>
        {subText && (
          <AText
            breed="R"
            size="m"
            className={clsx(styles.subText, classNames.subTextClassName)}
          >
            {subText}
          </AText>
        )}
        {linkText && Link && (
          <Link
            to={linkPath}
            className={clsx(
              styles.homeLink,
              styles.text,
              classNames.textClassName
            )}
          >
            {linkText}
          </Link>
        )}
      </Box>
    </Box>
  );
};
