import { propEq } from 'ramda';
import { USER_ROLES } from '../../../constants';
import { useUserStore } from '../../store';

export const selectIsLoggedIn = () => propEq(USER_ROLES.USER, 'role');

export const useIsLoggedIn = () => useUserStore(selectIsLoggedIn());
