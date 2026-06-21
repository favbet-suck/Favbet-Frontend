/* eslint-disable no-underscore-dangle */

import { useCallback, useEffect } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import {
  BetLimitNotification,
  IHUB_NOTIFICATION_TYPES
} from '@namespace/games';
import { getRootPath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useHistory, useRouteParams, useSearchParams } from '@namespace/router';
import { useLogout } from '@namespace/user';
import {
  useAccountStatuses,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { getSmarticoAccessCheck } from '../../api/getSmarticoAccessCheck';
import { SMARTICO_USER_ERROR_CODE } from '../../constants';
import { extractActionType } from '../../utils/extractActionType';

export const useSmarticoActions = () => {
  const { customNotification } = useNotifications();
  const isLoggedIn = useIsLoggedIn();

  const { isBonusHunter } = useAccountStatuses();

  const { push } = useHistory();

  const { smarticoDeepLinks = {}, withoutSmarticoAccessCheck = false } =
    useOtherSettings();
  const { sFrame: smarticoFrame } = useSearchParams();
  const { login, register } = useGeneralRoutes();
  const { pathname } = useLocation();
  const { logout } = useLogout();
  const smarticoType = extractActionType(smarticoFrame);
  const { userInfoLoaded } = useUserInfoLoaded();
  const { isRedirectToRegisterIfPageNotAllowedBySegment } = useOtherSettings();
  const redirectPage = isRedirectToRegisterIfPageNotAllowedBySegment
    ? register
    : login;
  const redirectToLoginUrl = `${redirectPage}?${REDIRECT_PARAM}${pathname}?sFrame=${smarticoFrame}`;

  const { gameCode, provider } = useRouteParams(
    `/:service/show-game/:provider/:gameCode`
  );
  const isGamePage = gameCode || provider;

  const startSmarticoScript = useCallback(() => {
    const deepLink = smarticoDeepLinks[smarticoType];

    if (deepLink) {
      _smartico.dp(deepLink);
    }
  }, [smarticoType, smarticoDeepLinks]);

  useEffect(() => {
    (async () => {
      if (!isLoggedIn && userInfoLoaded && smarticoFrame) {
        push(redirectToLoginUrl);
        return;
      }

      if (!isLoggedIn || !userInfoLoaded || !smarticoFrame) {
        return;
      }

      const runSmartico = () => {
        if (window._smartico) {
          const basePath = getRootPath(pathname);
          const resolvedPath = basePath === '/casino' ? '/' : basePath;
          const goBackPath = isGamePage ? resolvedPath : pathname;

          if (isGamePage) {
            push(`${resolvedPath}?sFrame=${smarticoFrame}`);
            return;
          }

          startSmarticoScript();

          _smartico.on('gf_closing', () => {
            window._smarticoClosingTime = Date.now();
            push(goBackPath);
          });
        }
      };

      if (withoutSmarticoAccessCheck) {
        if (isBonusHunter) {
          push(
            `/restricted-access?sErrorCode=${SMARTICO_USER_ERROR_CODE.BONUS_HUNTERS}`
          );
          return;
        }
        runSmartico();
        return;
      }

      const { errorCode, status: playersStatus } =
        await getSmarticoAccessCheck();

      if (playersStatus === 'error' && errorCode && smarticoFrame) {
        // If the user is a Terrorist / Under sanction, we have to log out that asshole!
        // u can see statuses(errorCode) here https://wiki.betinvest.work/display/API/Smartico+error+codes
        if (errorCode === SMARTICO_USER_ERROR_CODE.TERRORIST) {
          logout();
          return;
        }

        if (errorCode === SMARTICO_USER_ERROR_CODE.WITH_LIMIT_MAX_BET) {
          customNotification({
            NotificationComponent: BetLimitNotification,
            timeout: null,
            notificationProps: {
              errorCode: IHUB_NOTIFICATION_TYPES.blocked_by_max_bet_limit
            },
            notificationType: NOTIFICATION_TYPES.BET_LIMIT
          });
          push(pathname);
          return;
        }

        push(`/restricted-access?sErrorCode=${errorCode}`);
      } else if (playersStatus === 'success') {
        runSmartico();
      }
    })();
  }, [
    smarticoFrame,
    isLoggedIn,
    window._smartico,
    pathname,
    isGamePage,
    userInfoLoaded
  ]);
};
