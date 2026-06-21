import { propOr } from 'ramda';
import { useUserStore } from '../../store';

export const selectAccountStatuses = () => propOr({}, 'accountStatuses');

export const useAccountStatuses = () => useUserStore(selectAccountStatuses());
