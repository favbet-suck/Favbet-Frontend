import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

export const FavoritesLink = ({
  to,
  title,
  count,
  size = 's',
  className = '',
  onClick
}) => {
  const isLoggedIn = useIsLoggedIn();

  return (
    isLoggedIn && (
      <LocalizedNavLink
        data-role="sports-favorites-link"
        to={to}
        className={`${styles.item} ${className}`}
        activeClassName={styles.active}
        onClick={onClick}
      >
        <Box className={styles.container}>
          <Icon
            size={size}
            name="icons/general/state/favorite-on"
            color="state_favorite"
            className={styles.icon}
          />
          <AText
            breed="B"
            className={clsx(styles.title, styles.decorationText)}
            data-role="sports-favorites-link-text"
          >
            {title}
          </AText>
          {Number(count) > -1 && (
            <Box
              align="center"
              justify="center"
              className={styles.count}
              data-role="sports-favorites-link-counter"
            >
              {count}
            </Box>
          )}
        </Box>
      </LocalizedNavLink>
    )
  );
};
