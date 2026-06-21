import { AText } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const FavoritesLink = ({ to, title, onClick }) => {
  const isLoggedIn = useIsLoggedIn();

  return (
    isLoggedIn && (
      <LocalizedNavLink
        data-role="sports-favorites-link"
        to={to}
        className={styles.item}
        activeClassName={styles.active}
        onClick={onClick}
      >
        <Icon
          size="l"
          name="icons/general/state/favorite-on"
          className={styles.icon}
        />
        <AText
          breed="R"
          className={styles.title}
          size="m"
          data-role="sports-favorites-link-text"
        >
          {title}
        </AText>
      </LocalizedNavLink>
    )
  );
};

export default FavoritesLink;
