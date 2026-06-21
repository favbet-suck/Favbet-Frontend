import { useEffect, useRef } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import { MODE } from '../../constants';
import {
  useCategory,
  useEvent,
  useSportBySportSlug,
  useSportsbookStore,
  useTournament
} from '../../store';
import type { ServiceId } from '../../store/types';

export const useGetPathParams = (
  serviceIdProp?: ServiceId,
  isMemoizedParams = true,
  additionalPaths?: string[]
) => {
  const {
    liveSport,
    preMatchSport,
    topEvents,
    preMatchCategory,
    preMatchTournament,
    preMatchEvent,
    liveEvent,
    cyberSportCategory,
    preMatchFilter
  } = useGeneralRoutes();
  const { pathname } = useLocation();
  const serviceIdByPath = [
    preMatchSport,
    preMatchCategory,
    cyberSportCategory,
    preMatchEvent,
    topEvents,
    preMatchFilter,
    preMatchTournament
  ].some((item) => pathname.includes(item))
    ? MODE.PRE_MATCH
    : MODE.IN_PLAY;

  const serviceId = serviceIdProp ?? serviceIdByPath;

  const paths = [
    `${preMatchSport}/:sportName`,
    `${liveSport}/:sportName`,
    `${preMatchCategory}/:sportName/:categoryId`,
    `${cyberSportCategory}/:categoryId`,
    `${liveEvent}/:sportName/:eventId`,
    `${preMatchEvent}/:sportName/:eventId`,
    `${topEvents}/:topId`,
    `${preMatchFilter}/:sportName`,
    `${preMatchTournament}/:sportName/:tournamentId`,
    ...(additionalPaths || [])
  ];
  const routeParams = useMatchPath(paths);
  const routeParamsRef = useRef(routeParams);

  let { sportName, categoryId, eventId, topId, tournamentId } = routeParams;

  if (isMemoizedParams) {
    sportName = routeParamsRef.current.sportName;
    categoryId = routeParamsRef.current.categoryId;
    eventId = routeParamsRef.current.eventId;
    topId = routeParamsRef.current.topId;
    tournamentId = routeParamsRef.current.tournamentId;
  }

  const event = useEvent(eventId);
  const { categoryId: eventCategoryId } = event || {};
  const { isLoaded: isSportLoaded } = useSportsbookStore('sportDataState');
  const activeSport = useSportBySportSlug(sportName, serviceId);

  const activeCategory = useCategory(categoryId || eventCategoryId, serviceId);
  const activeTournament = useTournament(tournamentId, serviceId);

  useEffect(() => {
    if (isMemoizedParams) {
      routeParamsRef.current = { ...routeParamsRef.current, ...routeParams };
    }
  }, [routeParams, isMemoizedParams]);

  return {
    sportSlug: sportName,
    eventId,
    event,
    topId,
    categoryId: (categoryId && Number(categoryId)) || eventCategoryId,
    isSportLoaded,
    activeSport,
    category: activeCategory,
    tournament: activeTournament,
    tournamentId: tournamentId != null ? Number(tournamentId) : tournamentId
  };
};
