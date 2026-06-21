import { pathOr, pipe } from 'ramda';
import { usePromotionsStore } from '../../store';

export const selectHasTournaments = () =>
  pipe(pathOr(0, ['tournaments', 'length']), (length) => length > 0);

export const useHasTournaments = () =>
  usePromotionsStore(selectHasTournaments());
