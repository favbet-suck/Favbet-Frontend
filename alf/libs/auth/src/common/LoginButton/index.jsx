import { matchPath } from 'react-router';
import clsx from 'clsx';
import { Button } from '@alf/uikit';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { useRoutesAsModalOnly } from '@namespace/page-in-modal';
import { useAddSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

import styles from './index.module.css';

const LoginButton = ({
  className = '',
  actionType = 'color3',
  buttonSize = 's',
  intent = 'secondary'
}) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const { login, games, gamePreview } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();
  const { userInfoLoaded } = useUserInfoLoaded();
  const addSearchParams = useAddSearchParams();
  const { pathname } = useLocation();

  const routesAsModalOnly = useRoutesAsModalOnly();

  const isLoginPageInModal = routesAsModalOnly.includes(login);

  if (!userInfoLoaded) {
    return null;
  }

  const isCasinoGamePage = matchPath(
    { path: `${games}${gamePreview}/:providerId/:gameId`, end: false },
    pathname
  );

  const loginButtonAsLink =
    !isCasinoGamePage || (isCasinoGamePage && isLoginPageInModal);

  const onClick = () => {
    if (!loginButtonAsLink) {
      addSearchParams({ playMode: 'real' });
    }

    logAmplitude({
      actionName: LOG_ACTIONS.LOGIN_OPEN,
      attributes: {
        entry_point: 'header'
      }
    });
  };

  return (
    <Button
      {...(loginButtonAsLink && {
        component: LocalizedLink,
        to: `${login}?from=${
          isDesktop ? ACTION_LOCATIONS.HEADER_DESKTOP : ACTION_LOCATIONS.HEADER
        }`
      })}
      size={buttonSize}
      actionType={actionType}
      className={clsx(styles.loginBtn, className)}
      intent={intent}
      data-role="header-login-button"
      onClick={onClick}
    >
      {t('login.header')}
    </Button>
  );
};

export default LoginButton;
