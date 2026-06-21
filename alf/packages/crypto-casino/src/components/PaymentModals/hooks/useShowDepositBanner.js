import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';

export const useShowDepositBanner = (onIFrame = false) => {
  const { depositBonusPopupConfig = {} } = useOtherSettings();

  const { enabled = false, postRegistrationDelayDays = 3 } =
    depositBonusPopupConfig;

  const POST_REGISTRATION_DELAY_MS = useMemo(() => {
    return postRegistrationDelayDays * 24 * 60 * 60 * 1000;
  }, [postRegistrationDelayDays]);

  const { countOfSuccessfulDeposits, registrationDate } = useUserStore([
    'countOfSuccessfulDeposits',
    'registrationDate'
  ]);

  const depositConfirmPopupShowed = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.DEPOSIT_CONFIRM_POPUP_SHOWED
  );

  const registrationTime = new Date(registrationDate).getTime();

  const postRegistrationPeriodExpired =
    Date.now() >= registrationTime + POST_REGISTRATION_DELAY_MS;

  // If user is filling iFrame fields, deposit counter counts 1 more time
  const userMadeDeposit = onIFrame
    ? countOfSuccessfulDeposits > 1
    : countOfSuccessfulDeposits > 0;

  return (
    enabled &&
    !depositConfirmPopupShowed &&
    !userMadeDeposit &&
    !postRegistrationPeriodExpired
  );
};
