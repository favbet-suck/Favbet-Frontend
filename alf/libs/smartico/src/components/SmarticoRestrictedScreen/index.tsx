import { useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { SMARTICO_USER_ERROR_CODE } from '../../constants';

import styles from './index.module.css';

export const SmarticoRestrictedScreen = () => {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const { isDesktop } = useDeviceStore();
  const { limits, profileDocuments, gamingActivity, restrictedAccess } =
    useGeneralRoutes();
  const { sErrorCode } = useSearchParams();
  const errorCode = Number(sErrorCode) || null;
  const { userInfoLoaded } = useUserInfoLoaded();
  const { replace } = useHistory();
  const { home } = useGeneralRoutes();

  const UNVERIFIED_ERRORS = [
    SMARTICO_USER_ERROR_CODE.NOT_VERIFIED,
    SMARTICO_USER_ERROR_CODE.PASSPORT_IN_VERIFICATION,
    SMARTICO_USER_ERROR_CODE.ADDITIONAL_DOCUMENT_REQUIRED
  ];

  const ERROR_CONFIG = {
    DEFAULT: {
      image: 'self_excluded',
      textKey: 'web.restrictionpage.default.notification'
    },
    [SMARTICO_USER_ERROR_CODE.UNVERIFIED]: {
      image: 'unverified',
      textKey: 'web.restrictionpage.unverified.notification',
      buttonTextKey: 'web.restrictionpage.unverified.button',
      showButton: true,
      routeKey: 'profileDocuments'
    },
    [SMARTICO_USER_ERROR_CODE.WITH_LIMIT_MAX_LOSS]: {
      image: 'self_excluded',
      textKey: 'web.restrictionpage.lossLimit.notification',
      buttonTextKey: 'web.restrictionpage.lossLimit.button',
      showButton: true,
      routeKey: 'limits'
    },
    [SMARTICO_USER_ERROR_CODE.WITH_LIMIT_GAME_ACTIVITY]: {
      image: 'self_excluded',
      textKey: 'web.restrictionpage.gameactivitylimit.notification',
      buttonTextKey: 'web.restrictionpage.gameactivitylimit.button',
      showButton: true,
      routeKey: 'gamingActivity'
    },
    [SMARTICO_USER_ERROR_CODE.SELF_EXCLUDED]: {
      image: 'self_excluded',
      textKey: 'web.restrictionpage.selfExcluded.notification',
      showButton: false
    }
  };

  let configKey = Number(errorCode);
  if (UNVERIFIED_ERRORS.includes(Number(errorCode))) {
    configKey = -2;
  }

  const {
    image,
    textKey,
    routeKey = '',
    showButton,
    buttonTextKey = ''
  } = ERROR_CONFIG[configKey] || ERROR_CONFIG.DEFAULT;
  const routes = {
    limits,
    profileDocuments,
    gamingActivity
  };
  const isRestrictedPage = useMemo(() => {
    return pathname.replace(/\/+$/, '') === restrictedAccess;
  }, [pathname, restrictedAccess]);

  if (!errorCode && userInfoLoaded && isRestrictedPage) {
    return replace(home);
  }

  return (
    errorCode && (
      <Box
        className={styles.wrapper}
        justify="center"
        align="center"
        direction="column"
      >
        <Image
          data-role="smartico-restricted-screen-image"
          name={`general/restrictions_${image}`}
          className={styles.img}
        />
        <AText
          data-role={`smartico-restricted-screen-text-${configKey}`}
          className={styles.placeholderText}
          breed="BU"
          size={isDesktop ? 'xl' : 'l'}
          color="txt_color_3"
          align="center"
        >
          {t(textKey)}
        </AText>
        {showButton && (
          <Button
            data-role={`smartico-restricted-screen-btn-${configKey}`}
            className={styles.buttonPlay}
            component={LocalizedLink}
            to={routes[routeKey as keyof typeof routes]}
            intent="secondary"
            size="m"
            actionType="color3"
          >
            {t(buttonTextKey)}
          </Button>
        )}
      </Box>
    )
  );
};
