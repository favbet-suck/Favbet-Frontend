import { useMemo } from 'react';
import { matchPath } from 'react-router';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import {
  HallOfFameBreadCrumbs,
  LobbyBreadCrumbs,
  PromoBreadCrumbs
} from './components';

const BreadCrumbs = () => {
  const { pathname } = useLocation();
  const {
    home,
    games,
    casinoLive,
    instantGames,
    gameLauncher,
    promotions,
    hallOfFame
  } = useGeneralRoutes();

  const breadcrumbsConfig = [
    {
      paths: [
        // base routes
        home,
        casinoLive,
        instantGames,
        // play game
        `${games}${gameLauncher}/:providerId/:gameId`,
        `${casinoLive}${gameLauncher}/:providerId/:gameId`,
        `${instantGames}${gameLauncher}/:providerId/:gameId`,
        // categorys
        `${games}/:category`,
        `${casinoLive}/:category`,
        `${instantGames}/:category`,
        // providers
        `${games}/:provider/all`,
        `${casinoLive}/:provider/all`,
        `${instantGames}/:provider/all`,
        // collections
        `${games}/collections/:collectionName`,
        // jackpot
        `${games}/jackpot/:jackpotCategoryId`
      ],
      component: () => <LobbyBreadCrumbs />
    },
    {
      paths: [
        `${promotions}/:promoType/all/`,
        `${promotions}/:promoType/:promoId/`
      ],
      component: () => <PromoBreadCrumbs />
    },
    {
      paths: [`${hallOfFame}/`],
      component: () => <HallOfFameBreadCrumbs />
    }
  ];

  const getBreadcrumbComponent = () => {
    const foundConfig = breadcrumbsConfig.find((config) =>
      config.paths.some((path) => matchPath({ path, end: true }, pathname))
    );

    return foundConfig?.component || (() => <></>);
  };

  const BreadcrumbComponent = useMemo(getBreadcrumbComponent, [pathname]);

  return <BreadcrumbComponent />;
};

export default BreadCrumbs;
