import { IS_TELEGRAM } from '@namespace/telegram-app';
import {
  useAccountStatuses,
  useDocumentsStatus,
  useIsLoggedIn,
  useUserStore
} from '@namespace/user/src/store';

export const useButtonUserState = () => {
  const isLoggedIn = useIsLoggedIn();
  const { id: userId, isDefaultRegisteredUser } = useUserStore([
    'id',
    'isDefaultRegisteredUser'
  ]);

  const { verified } = useDocumentsStatus();

  const {
    isNeedSetupLimits,
    isPassportInVerification,
    isAdditionalInformationRequired,
    isPassportVerifiedByRisk
  } = useAccountStatuses();

  const isNotVerified =
    !isPassportInVerification &&
    !isAdditionalInformationRequired &&
    !isPassportVerifiedByRisk &&
    !IS_TELEGRAM;

  return {
    userId,
    verified,
    isLoggedIn,
    isNotVerified,
    isDefaultRegisteredUser,
    isNeedSetupLimits
  };
};
