import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { get } from '@namespace/helpers';
import { IGame, IGamesProvider } from '../../../types';

export interface IGetGamesByLaunchIdsResponse {
  games: IGame[];
  providers: IGamesProvider[];
}

export const getGamesByLaunchIds = (
  launchIds: (string | number)[],
  useStatus: boolean = false
) =>
  get<IGetGamesByLaunchIdsResponse>(
    `${ENDPOINTS.CMS.GAMES_BY_LAUNCH_IDS}?${
      useStatus ? 'status=all&' : ''
    }${launchIds
      .map((launchId) =>
        launchId && launchId !== '0' ? `launchGameIds[]=${launchId}&` : ''
      )
      .join('')
      .slice(0, -1)}` // remove last extra "&" sign in the end
  ).then((response) => camelizeKeys<IGetGamesByLaunchIdsResponse>(response));
