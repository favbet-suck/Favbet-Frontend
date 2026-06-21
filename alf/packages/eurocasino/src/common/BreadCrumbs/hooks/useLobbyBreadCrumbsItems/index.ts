import { useMemo } from 'react';
import { matchPath } from 'react-router';
import { find } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import {
  CASINO_TYPE,
  useCasinoSettings,
  useCollection,
  useGamesStore,
  useProvider,
  WIDGET_TYPES
} from '@namespace/games';
import { useI18n, useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import { useGetCategoriesList } from '../../../../libs/games';
import { formatToMicrodata } from '../formatToMicrodata';

export const useLobbyBreadCrumbsItems = () => {
  const { t, language } = useI18n();
  const { pathname } = useLocation();
  const gamesList = useGamesStore('games');
  const { gameLauncher, casinoLive, instantGames, games } = useGeneralRoutes();

  const useGetCasinoTypeByLobbyPath = (path: string) => {
    return useMemo(() => {
      switch (path) {
        case casinoLive:
          return CASINO_TYPE.CASINO_LIVE;
        case instantGames:
          return CASINO_TYPE.INSTANT_GAMES;
        default:
          return CASINO_TYPE.CASINO;
      }
    }, [path]);
  };

  const { params: { service: casinoLobbyPath = '' } = {} } =
    matchPath({ path: '/:service/*' }, pathname) || {};

  const casinoType = useGetCasinoTypeByLobbyPath(`/${casinoLobbyPath}`);
  const { collectionFeed: collectionsFeedName } = useCasinoSettings(casinoType);

  const { provider, category, collectionName, gameId } = useMatchPath([
    // play game
    `${casinoLobbyPath}${gameLauncher}/:provider/:gameId`,
    // categorys
    `${casinoLobbyPath}/:category`,
    // providers
    `${casinoLobbyPath}/:provider/all`,
    // collections
    `${games}/collections/:collectionName`
  ]);

  const { providerName } = useProvider(provider);
  const { categories: allCategories } = useGetCategoriesList({
    casinoType,
    showRecommendedCategory: true
  });
  const categoryItem = find(allCategories, { id: category });

  const collectionNameKey: string = useCollection(
    collectionName,
    collectionsFeedName,
    'title'
  ) as string;

  const breadCrumbConfig = useMemo(
    () => [
      {
        path: `${casinoLobbyPath}${gameLauncher}/:providerId/:gameId`,
        crumbs: [
          {
            label: gamesList?.data[gameId]?.providerName || '',
            path: `/${casinoLobbyPath}/${provider}/all/`
          },
          { label: gamesList?.data[gameId]?.gameName || '', path: '/' }
        ]
      },
      {
        path: `${casinoLobbyPath}/${WIDGET_TYPES.COLLECTIONS}/:collectionName`,
        crumbs: [{ label: t(collectionNameKey) || '', path: '/' }]
      },
      {
        path: `${casinoLobbyPath}/:providerId/all`,
        crumbs: [{ label: providerName || '', path: '/' }]
      },
      {
        path: `${casinoLobbyPath}/:categoryId`,
        crumbs: [{ label: categoryItem?.label || '', path: '/' }]
      }
    ],
    [
      casinoLobbyPath,
      gameLauncher,
      gamesList,
      categoryItem,
      collectionNameKey,
      gameId,
      provider,
      providerName
    ]
  );

  const breadCrumbItems = useMemo(() => {
    const items = [{ label: t('footer.breadcrumbs.home'), path: '/' }];

    if (casinoType !== CASINO_TYPE.CASINO) {
      items.push({
        label: t(`footer.breadcrumbs.${casinoType}`),
        path: `/${casinoLobbyPath}/`
      });
    }

    const matchedConfig = breadCrumbConfig.find(({ path }) =>
      matchPath({ path }, pathname)
    );
    if (matchedConfig) {
      items.push(...matchedConfig.crumbs);
    }

    return items;
  }, [pathname, breadCrumbConfig, casinoType]);

  const microdataLinks = formatToMicrodata(breadCrumbItems, language);

  return { breadCrumbItems, microdataLinks };
};
