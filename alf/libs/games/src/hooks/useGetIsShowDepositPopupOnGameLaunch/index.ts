import { useCallback } from 'react';
import { isNil } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import {
  useAccountStatuses,
  useActiveWalletFields,
  useIsFreeToPlayUser,
  useUserInfoLoaded
} from '@namespace/user/src/store';

const DEPOSIT_POPUP_AMOUNT_THRESHOLD = 0.1;

export const useGetIsShowDepositPopupOnGameLaunch = () => {
  const { isShowDepositPopupOnGameLaunch = false } = useOtherSettings();
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();
  const { isNeedSetupLimits } = useAccountStatuses();
  const isFreeToPlayUser = useIsFreeToPlayUser();

  const { deposit } = useActiveWalletFields(['deposit']);

  return useCallback(
    (isRealMode?: boolean) => {
      const isShowedDepositPopupOnLaunch = getSessionStorageValue(
        SESSION_STORAGE_KEYS.IS_SHOWED_DEPOSIT_POPUP_ON_GAME_LAUNCH,
        ''
      );

      // TODO: isNeedSetupLimits check should be inside useIsFreeToPlayUser logic
      const isRestrictedUser =
        (!isFreeToPlayUser || isNeedSetupLimits) && isRealMode;

      return (
        isShowDepositPopupOnGameLaunch &&
        !isShowedDepositPopupOnLaunch &&
        isLoggedIn &&
        userInfoLoaded &&
        isRealMode &&
        !isNil(deposit) &&
        deposit < DEPOSIT_POPUP_AMOUNT_THRESHOLD &&
        !isRestrictedUser
      );
    },
    [
      deposit,
      isFreeToPlayUser,
      isLoggedIn,
      isNeedSetupLimits,
      isShowDepositPopupOnGameLaunch,
      userInfoLoaded
    ]
  );
};
