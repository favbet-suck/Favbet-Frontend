import { pathOr } from 'ramda';
import { IGamesProviderNormalised } from '../../../types';
import { useGamesStore } from '../../store';

export const useProvider = (providerId: string) =>
  useGamesStore(
    pathOr({} as IGamesProviderNormalised, ['providers', 'data', providerId])
  );
