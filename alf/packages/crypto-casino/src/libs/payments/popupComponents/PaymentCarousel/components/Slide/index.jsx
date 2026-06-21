import { forwardRef, memo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { getCountryIdFromCookie } from '@namespace/helpers';

import styles from './index.module.css';

const countryId = getCountryIdFromCookie();

export const Slide = memo(
  forwardRef(
    (
      {
        serviceId,
        icon,
        name,
        isSelected,
        customClassName,
        onClick = () => {}
      },
      ref
    ) => {
      const onSlideClick = () => {
        logAction(LOG_ACTIONS.PAYMENT_MENU, {
          category: name,
          location: countryId
        });

        onClick();
      };

      return (
        <Box
          ref={ref}
          key={serviceId}
          align="center"
          justify="center"
          className={clsx(
            [styles.slide, isSelected && styles.selected],
            customClassName
          )}
          data-testid="slide"
          onClick={onSlideClick}
        >
          <img
            className={styles.img}
            src={icon}
            alt={name}
            draggable={false}
            data-testid="slide-image"
          />
          <AText color="sm_txt_color_2" className={styles.name}>
            {name}
          </AText>
        </Box>
      );
    }
  )
);
