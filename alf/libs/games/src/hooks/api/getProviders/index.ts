import { ENDPOINTS } from '@namespace/endpoints';
import { get } from '@namespace/helpers';
import { IGamesProvider } from '../../../types';

export const getProviders = (): Promise<IGamesProvider[]> =>
  get(ENDPOINTS.CMS.GAMES_PROVIDERS);
