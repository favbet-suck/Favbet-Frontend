import { forwardRef } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { LocalizedLink } from '@namespace/i18n';
import { IconFromCms } from '@namespace/navigation-menu';

import styles from './index.module.css';

const SliderItem = forwardRef(
  ({ logo, isActive, label, link, id, onClick, className }, ref) => {
    const onClickHandler = (e) => {
      logAction(LOG_ACTIONS.CLICK_CATEGORIES, { label: id, link });

      if (onClick) {
        onClick(e);
      }
    };

    return (
      <LocalizedLink
        ref={ref}
        to={link}
        className={clsx([
          styles.mobileItem,
          isActive && styles.mobileItemActive,
          className
        ])}
        onClick={onClickHandler}
        data-role={isActive ? 'active-category' : undefined}
      >
        <Box className={styles.categoryImg}>
          <IconFromCms icon={logo} />
        </Box>

        <AText breed="R" bold={true} size="s" align="center">
          {label}
        </AText>
      </LocalizedLink>
    );
  }
);

export default SliderItem;
