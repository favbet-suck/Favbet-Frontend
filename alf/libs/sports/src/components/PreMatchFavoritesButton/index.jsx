import { clsx } from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserInfoLoaded } from '@namespace/user/src/store';

import styles from './index.module.css';

const PreMatchFavoritesButton = ({ classNames = {} }) => {
  const {
    buttonWrapperClassName = '',
    markedClassName = '',
    buttonClassName = ''
  } = classNames;

  const { t } = useI18n();
  const { preMatchFavorites } = useGeneralRoutes();
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();

  if (userInfoLoaded && isLoggedIn) {
    return (
      <Box
        className={clsx(styles.buttonWrapper, buttonWrapperClassName)}
        justify="center"
      >
        <Box className={clsx(styles.button, buttonClassName)} align="center">
          <LocalizedLink to={preMatchFavorites} className={styles.buttonText}>
            {t('sportsbook.goToLiveFavoritesPart1')}
            <span className={clsx(styles.marked, markedClassName)}>
              {t('header.submenu.sports')}
            </span>
          </LocalizedLink>
          <Icon
            className={styles.icon}
            name="icons/general/nav/go-to"
            color="btn_quaternary_color_3"
            size="s"
          />
        </Box>
      </Box>
    );
  }

  return null;
};

export default PreMatchFavoritesButton;
