import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { BadgeNew } from '../AdvFilter/BadgeNew';

import styles from './index.module.css';

export const CustomFilterLink = ({ className = '', onClick }) => {
  const isLoggedIn = useIsLoggedIn();
  const userId = useUserStore('id');
  const { customFilter } = useGeneralRoutes();
  const { t } = useI18n();
  const { isSportsBookAdvFilterEnabled } = useOtherSettings();

  const wrappedOnClick = useCallback(
    (...args) => {
      logAction(LOG_ACTIONS.ADV_FILTER_MENU_CUSTOM_FILTER_CLICK, { userId });

      onClick?.(...args);
    },
    [onClick, userId]
  );

  if (!isSportsBookAdvFilterEnabled || !isLoggedIn) {
    return null;
  }

  return (
    <LocalizedNavLink
      data-role="sports-custom-filter-link"
      to={customFilter}
      className={`${styles.item} ${className}`}
      activeClassName={styles.active}
      onClick={wrappedOnClick}
    >
      <Box className={styles.container}>
        <Icon
          size="s"
          name="icons/nav_menu/sports"
          color="sm_txt_color_2"
          className={styles.icon}
        />
        <AText breed="B" className={clsx(styles.title, styles.decorationText)}>
          {t('sportsBook.sportsMenu.CustomFilter')}
        </AText>
        <BadgeNew className={styles.badge} />
      </Box>
    </LocalizedNavLink>
  );
};
