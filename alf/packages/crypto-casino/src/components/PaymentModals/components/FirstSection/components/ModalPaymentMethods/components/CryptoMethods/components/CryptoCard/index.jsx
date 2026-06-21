import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import IconMap from './icons';

import styles from './index.module.css';

export const CryptoCard = forwardRef(
  (
    {
      isActive = false,
      title,
      icon,
      iconSrc,
      onClick,
      classNames = {},
      isDisabled
    },
    ref
  ) => {
    const {
      cardWrapperClassName = '',
      cardTitleClassName = '',
      cardIconClassName = ''
    } = classNames;

    const Icon = IconMap[icon?.toUpperCase()];
    return (
      <Box
        className={clsx(
          styles.cardWrapper,
          cardWrapperClassName,
          isActive && styles.active,
          isDisabled && styles.disabled
        )}
        align="center"
        direction="column"
        gap="s"
        onClick={onClick}
        ref={isActive ? ref : null}
      >
        {iconSrc ? (
          <img
            src={iconSrc}
            alt=""
            className={clsx(styles.icon, cardIconClassName)}
          />
        ) : (
          <Icon className={clsx(styles.icon, cardIconClassName)} />
        )}
        <Box>
          <AText color="txt_color_1" className={cardTitleClassName}>
            {title}
          </AText>
        </Box>
      </Box>
    );
  }
);
