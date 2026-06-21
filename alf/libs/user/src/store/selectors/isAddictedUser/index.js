import { path } from 'ramda';
import { useUserStore } from '../../store';

export const selectIsAddictedUser = path(['accountStatuses', 'isAddictedUser']);

export const useIsAddictedUser = () => useUserStore(selectIsAddictedUser());
