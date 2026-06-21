import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserInfoLoaded } from '@namespace/user/src/store';

import styles from './index.module.css';

const LiveEventsButton = ({ classNames = {} }) => {
  const { buttonClassName = '' } = classNames;

  const { t } = useI18n();
  const { liveFavorites } = useGeneralRoutes();
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();

  if (userInfoLoaded && isLoggedIn) {
    return (
      <Box className={styles.buttonWrapper} justify="center">
        <Box className={clsx(styles.button, buttonClassName)} align="center">
          <LocalizedLink to={liveFavorites} className={styles.buttonText}>
            {t('sportsbook.goToLiveFavoritesPart1')}
            <span className={styles.marked}>
              {t('sportsbook.goToLiveFavoritesPart2')}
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

export default LiveEventsButton;
