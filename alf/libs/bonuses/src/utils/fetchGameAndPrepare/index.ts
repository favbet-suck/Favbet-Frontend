import { FormFactor } from '@namespace/device';
import {
  getFeedGames,
  getGamesByLaunchIds,
  IS_USE_PLEX_API
} from '@namespace/games';

export const fetchGameAndPrepare = async ({
  launchId,
  platform,
  lang
}: {
  launchId: number | string | null | undefined;
  platform: FormFactor;
  lang: string;
}) => {
  if (IS_USE_PLEX_API) {
    const {
      games: [{ id: gameId, providerId }]
    } = await getFeedGames({
      lang,
      platform,
      filter: { limit: 1, launchId: [String(launchId) || ''] }
    });

    return { gameId, providerId };
  }
  const {
    games: [{ gameId }],
    providers: [{ providerId }]
  } = await getGamesByLaunchIds([String(launchId) || ''], true);
  return { gameId, providerId };
};
