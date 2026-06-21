import { chunk } from 'lodash-es';
import {
  getFeedGames,
  getGamesByLaunchIds,
  IS_USE_PLEX_API
} from '@namespace/games';
import { normalizeBetItem } from '../normalize';
import {
  BetItem,
  BetsGame,
  BetsProvider,
  CmsGame,
  FetchGameAndPrepareArgs,
  FetchGamesByLaunchIdsArgs,
  NormalizedBets,
  PlexGame,
  PlexProvider
} from '../types';

export const normalize = (bets: BetItem[]): NormalizedBets =>
  bets.reduce<NormalizedBets>(
    (acc, curr) => {
      if (!curr.cardId) {
        return acc;
      }

      return {
        data: {
          ...acc.data,
          [curr.cardId]: normalizeBetItem(curr)
        },
        ids: [...acc.ids, curr.cardId]
      };
    },
    { data: {}, ids: [] }
  );

const normalizeCmsBetsGames = (games: CmsGame[] = []): BetsGame[] =>
  games.map((game) => ({
    gameName: game.gameName,
    gameId: Number(game.launchGameId),
    providerId: game.providerId
  })) || [];

const normalizePlexBetsGames = (games: PlexGame[] = []): BetsGame[] =>
  games.map((game) => ({
    gameName: game.name,
    gameId: Number(game.launchId),
    providerId: game.providerId
  })) || [];

const normalizePlexBetsProviders = (
  providers: PlexProvider[] = []
): BetsProvider[] =>
  providers.map((prov) => ({
    enabled: prov.enabled,
    providerColoredLogo: prov.logoColored,
    providerId: prov.id,
    providerLogo: prov.logo,
    providerName: prov.name,
    serviceId: prov.serviceId,
    tag: prov.tag
  })) || [];

export const fetchGamesByLaunchIdsAndPrepare = async ({
  launchIds,
  lang = '',
  platform = 'desktop'
}: FetchGamesByLaunchIdsArgs): Promise<{
  games: BetsGame[];
  providers: BetsProvider[];
}> => {
  const initialResult: { games: BetsGame[]; providers: BetsProvider[] } = {
    games: [],
    providers: []
  };
  if (IS_USE_PLEX_API) {
    const gamesResponsesPlex = await Promise.all(
      chunk(launchIds, 200).map((gameIdChunk) =>
        getFeedGames({
          lang,
          platform,
          filter: { limit: 200, launchId: gameIdChunk }
        })
      )
    );
    return gamesResponsesPlex?.reduce(
      (acc, result) => ({
        games: [...acc.games, ...normalizePlexBetsGames(result?.games)],
        providers: [
          ...acc.providers,
          ...normalizePlexBetsProviders(
            'providers' in result ? result.providers : []
          )
        ]
      }),
      initialResult
    );
  }
  const gamesResponsesCms = await Promise.all(
    chunk(launchIds, 300).map((gameIdChunk) =>
      getGamesByLaunchIds(gameIdChunk, true)
    )
  );
  return gamesResponsesCms?.reduce(
    (acc, result) => ({
      games: [...acc.games, ...normalizeCmsBetsGames(result?.games)],
      providers: [...acc.providers, ...(result?.providers ?? [])]
    }),
    initialResult
  );
};

export const fetchGameAndPrepare = async ({
  launchId,
  lang = '',
  platform = 'desktop'
}: FetchGameAndPrepareArgs): Promise<{
  gameName: string;
  providerName: string;
}> => {
  if (IS_USE_PLEX_API) {
    const {
      games: [{ name: gameName, providerName }]
    } = await getFeedGames({
      lang,
      platform,
      filter: { limit: 1, launchId: [launchId] }
    });

    return { gameName, providerName };
  }

  const {
    games: [{ gameName }],
    providers: [{ providerName }]
  } = await getGamesByLaunchIds([launchId], true);

  return { gameName, providerName };
};
