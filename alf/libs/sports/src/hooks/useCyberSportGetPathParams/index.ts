import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { normalizePath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import {
  useCyberSportCategory,
  useCyberSportSport,
  useCyberSportTournament
} from '../../store';
import type {
  CategoryId,
  MixedCategory,
  Sport,
  Tournament,
  TournamentId
} from '../../store/types';

type UseCyberSportGetPathParams = () => {
  activeSport: Sport | Record<string, never>;
  category: MixedCategory | null;
  categoryId: CategoryId | null;
  tournament: Tournament | null;
  isAllSports: boolean;
  isFavorites: boolean;
  isPathExist: boolean;
};

export const useCyberSportGetPathParams: UseCyberSportGetPathParams = () => {
  const { pathname } = useLocation();
  const {
    cyberSportCategory,
    cyberSportTournament,
    cyberSportFavorites,
    cyberSport
  } = useGeneralRoutes();
  const paths = [
    `${cyberSportCategory}/:categoryId`,
    `${cyberSportTournament}/:categoryId/:tournamentId`
  ];

  const normalizedPath = normalizePath(pathname);
  const isFavorites = normalizedPath === normalizePath(cyberSportFavorites);
  const isAllSports = normalizedPath === normalizePath(cyberSport);
  const routeParams = useMatchPath(paths);
  const { categoryId: categoryIdStr, tournamentId: tournamentIdStr } =
    routeParams;
  const categoryId: CategoryId = Number(categoryIdStr);
  const tournamentId: TournamentId = Number(tournamentIdStr);

  const activeSport = useCyberSportSport() ?? {};

  const activeCategory = useCyberSportCategory(categoryId);

  const actualCategory = useMemo(
    () =>
      isFavorites
        ? // todo this cast is an obvious mistake, need to handle Favorites category differently
          ({ categoryId: 'favorites' } as unknown as MixedCategory)
        : activeCategory,
    [isFavorites, activeCategory]
  );

  const activeTournament = useCyberSportTournament(tournamentId);

  return {
    activeSport,
    category: actualCategory,
    categoryId: Number.isFinite(categoryId) ? categoryId : null,
    tournament: activeTournament,
    isAllSports,
    isFavorites,
    isPathExist: !isEmpty(routeParams)
  };
};
