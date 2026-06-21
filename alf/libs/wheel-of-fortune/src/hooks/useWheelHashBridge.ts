import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useAuthorizedCallback } from '@namespace/account';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { HASH_BONUS_WHEEL } from '../constants';
import { wheelActions } from '../store';

const { SET_WHEEL_STATE } = wheelActions;

export const useWheelHashBridge = () => {
  const location = useLocation();

  const { userInfoLoaded } = useUserInfoLoaded();

  const handleWheelVisibility = useAuthorizedCallback(() => {
    SET_WHEEL_STATE(true);
  }, `#${HASH_BONUS_WHEEL}`);

  useEffect(() => {
    const shouldOpen = location.hash.includes(HASH_BONUS_WHEEL);

    if (userInfoLoaded && shouldOpen) {
      handleWheelVisibility();
    }
  }, [location.hash, userInfoLoaded]);
};
