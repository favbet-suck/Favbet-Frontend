import { prop } from 'ramda';
import { shallow } from 'zustand/shallow';
import { useUserStore } from '../../store';
import type { UserState } from '../../types';
import { selectIsLoggedIn } from '../isLoggedIn';

export const selectUserInfoLoaded = () => (state: UserState) => {
  const isLoggedIn = selectIsLoggedIn()(state);
  const userInfoLoaded = prop('userInfoLoaded')(state);

  return { isLoggedIn, userInfoLoaded };
};

export const useUserInfoLoaded = (): {
  userInfoLoaded: boolean;
  isLoggedIn: boolean;
} => useUserStore(selectUserInfoLoaded(), shallow);
