import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useMatchPath } from '@namespace/router';
import { useIsUserMadeDeposit } from '@namespace/user';
import { nativeAppActions } from '../../store/actions';
import { useNativeAppStore } from '../../store/store';

export const useMobilePWABanner = () => {
  const { visiblePWAInstructions } = useNativeAppStore();
  const { SET_PWA_INSTRUCTIONS } = nativeAppActions;

  const { casinoLaunch } = useGeneralRoutes();

  const isPWABannerDisabled = getCookie(
    COOKIES_KEYS.IS_MOBILE_PWA_BANNER_DISABLED,
    false
  );
  const { isMobile, isTablet, isPWA } = useDeviceStore();

  const isUserMadeDeposit = useIsUserMadeDeposit();
  const isGameNow = !isEmpty(
    useMatchPath([`${casinoLaunch}/:providerId/:gameId`])
  );

  return {
    isShowPWABanner:
      !isPWA &&
      (isTablet || isMobile) &&
      !isPWABannerDisabled &&
      !isGameNow &&
      isUserMadeDeposit,
    isShowInstructions: visiblePWAInstructions,
    onSetInstructions: SET_PWA_INSTRUCTIONS
  };
};
