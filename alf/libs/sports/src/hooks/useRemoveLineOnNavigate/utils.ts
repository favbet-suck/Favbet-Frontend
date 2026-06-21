import { and, any, anyPass, complement, pipe, props } from 'ramda';

const topEventsListPageNames = ['topEvents'];

const preMatchListPageNames = [
  ...topEventsListPageNames,
  'preMatchFavorites',
  'preMatchSport',
  'preMatchCategory',
  'preMatchTournament',
  'preMatchFilter',
  'customFilter'
];

const liveListPageNames = ['liveFavorites', 'liveSport', 'liveSportAll'];

const cyberSportListPages = [
  'cyberSport',
  'cyberSportCategory',
  'cyberSportTournament',
  'cyberSportFavorites'
];

const listPageNames = [
  ...preMatchListPageNames,
  ...liveListPageNames,
  ...cyberSportListPages
];

type Routes = { [key: string]: string };

export const isDetailsPage = (pathname = '', routes: Routes) =>
  [routes.preMatchEvent, routes.liveEvent].some((pagePath) =>
    pathname.startsWith(pagePath)
  );

const isPageOfType =
  (pageNames: string[]) => (pathname: string, routes: Routes) =>
    pipe<[Routes], string[], boolean>(
      props(pageNames),
      any((page: string) => pathname.startsWith(page))
    )(routes);

export const isListPage = and(
  isPageOfType(listPageNames),
  complement(isDetailsPage)
);

export const isPreMatchSportsPage = (pathname: string, routes: Routes) =>
  pathname.startsWith(routes.preMatchSport);

export const isPreMatchListPage = isPageOfType(preMatchListPageNames);

export const isLiveListPage = isPageOfType(liveListPageNames);

export const isPreMatchPage = anyPass([isDetailsPage, isPreMatchListPage]);
