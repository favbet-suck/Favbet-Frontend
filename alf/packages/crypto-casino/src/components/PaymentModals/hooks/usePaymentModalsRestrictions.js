import { useEffect, useMemo } from 'react';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { useUserInfoLoaded } from '@namespace/user/src/store';

export const usePaymentModalsRestrictions = () => {
  const { userInfoLoaded, isGuest } = useUserInfoLoaded();

  const { close: closeModal } = useAuthorizationModal();

  const isRestricted = useMemo(() => {
    return userInfoLoaded && isGuest;
  }, [userInfoLoaded, isGuest]);

  useEffect(() => {
    if (isRestricted) {
      closeModal();
    }
  }, [userInfoLoaded, isGuest, closeModal]);

  return { isRestricted };
};
