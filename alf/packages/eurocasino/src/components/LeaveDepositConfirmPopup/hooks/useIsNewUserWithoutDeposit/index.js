import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';

export const useIsNewUserWithoutDeposit = (onIFrame = false) => {
  const { leaveDepositPopup = {} } = useOtherSettings();

  const { enabled = false, postRegistrationDelayHours = 1 } = leaveDepositPopup;

  // Pay attention to the fact that the value is in hours, in the same hook we can use days
  const POST_REGISTRATION_DELAY_MS = useMemo(() => {
    return postRegistrationDelayHours * 60 * 60 * 1000;
  }, [postRegistrationDelayHours]);

  const { registrationDate, countOfSuccessfulDeposits = 0 } = useUserStore([
    'registrationDate',
    'countOfSuccessfulDeposits'
  ]);

  const depositConfirmPopupShowed = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.DEPOSIT_LEAVE_POPUP_FOR_SESSION_SHOWN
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
