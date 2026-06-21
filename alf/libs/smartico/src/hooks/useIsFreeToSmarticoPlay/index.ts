import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  useAccountStatuses,
  useDocumentsStatus
} from '@namespace/user/src/store';

export const useIsFreeToSmarticoPlay = (): boolean => {
  const { isFreeToPlayWithoutVerifiedDocs = true } = useOtherSettings();
  const { verified } = useDocumentsStatus();
  const { isSuspendedUser, isAddictedUser, isBonusHunter } =
    useAccountStatuses();

  return useMemo(
    () =>
      !(isSuspendedUser || isAddictedUser || isBonusHunter) &&
      (verified || isFreeToPlayWithoutVerifiedDocs),
    [
      verified,
      isFreeToPlayWithoutVerifiedDocs,
      isSuspendedUser,
      isAddictedUser,
      isBonusHunter
    ]
  );
};
