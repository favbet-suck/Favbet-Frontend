import { useMemo } from 'react';
import { matchPath } from 'react-router';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { BreadCrumbsMicrodata } from '@namespace/common';
import { IS_PRERENDER } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import {
  useGenerateHallOfFameBreadCrumbsItems,
  useGeneratePromoBreadCrumbsItems,
  useLobbyBreadCrumbsItems
} from '../../common/BreadCrumbs/hooks';

const FooterBreadCrumbsMicrodata = () => {
  const config = useComponentConfig();
  const { isPrerenderOnly = true } = config;
  const isRender = !isPrerenderOnly || (isPrerenderOnly && IS_PRERENDER);
  const { promotions, hallOfFame } = useGeneralRoutes();
  const { pathname } = useLocation();

  const tournamentPaths = [
    `${promotions}/:promoType/all/`,
    `${promotions}/:promoType/:promoId/`
  ];

  const isTournamentPath = tournamentPaths.some((path) => {
    const match = matchPath({ path, end: true }, pathname);
    return !!match;
  });
  const isHallOfFamePath = matchPath({ path: hallOfFame, end: true }, pathname);

  const { microdataLinks: promoBreadCrumbs } =
    useGeneratePromoBreadCrumbsItems();
  const { microdataLinks: lobbyBreadCrumbs } = useLobbyBreadCrumbsItems();
  const { microdataLinks: hallOfFameBreadCrumbs } =
    useGenerateHallOfFameBreadCrumbsItems();

  const items = useMemo(() => {
    if (!isRender) {
      return null;
    }

    if (isTournamentPath) {
      return promoBreadCrumbs;
    }
    if (isHallOfFamePath) {
      return hallOfFameBreadCrumbs;
    }

    return lobbyBreadCrumbs;
  }, [
    isRender,
    isTournamentPath,
    lobbyBreadCrumbs,
    promoBreadCrumbs,
    hallOfFameBreadCrumbs,
    isHallOfFamePath
  ]);

  if (!isRender) {
    return null;
  }
  return <BreadCrumbsMicrodata items={items} />;
};

export default FooterBreadCrumbsMicrodata;
