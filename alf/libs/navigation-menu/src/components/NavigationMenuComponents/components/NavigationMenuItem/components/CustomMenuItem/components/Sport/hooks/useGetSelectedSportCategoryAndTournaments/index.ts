import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';
import { MODE } from '@namespace/sports/src/constants';
import { useGetFilterParams } from '@namespace/sports/src/hooks/useGetFilterParams';
import { useGetPathParams } from '@namespace/sports/src/hooks/useGetPathParams';
import {
  useTournamentsByIds,
  useTournamentsIds
} from '@namespace/sports/src/store';
import { ServiceId } from '@namespace/sports/src/store/types';

export const useGetSelectedSportCategoryAndTournaments = ({
  serviceId
}: {
  serviceId: ServiceId;
}) => {
  const { tournament: tournamentIdParam } = useSearchParams();
  const { preMatchFilter, cyberSportTournament } = useGeneralRoutes();
  const {
    activeSport: pathActiveSport,
    categoryId: activeCategoryId,
    tournamentId,
    tournament
  } = useGetPathParams(MODE.PRE_MATCH, false, [
    `${cyberSportTournament}/:sportName/:tournamentId`
  ]);
  const { activeSport: filterActiveSport, tournamentIds } = useGetFilterParams(
    preMatchFilter,
    MODE.PRE_MATCH
  );
  const allTournamentsIds = useTournamentsIds(serviceId);

  const activeTournamentIds = useMemo(() => {
    const tId = tournamentIdParam ? Number(tournamentIdParam) : tournamentId;
    return tId ? [tId] : tournamentIds;
  }, [tournamentId, tournamentIds, tournamentIdParam]);
  // validated tournamentIds
  const activeTournamentsIds = useMemo(
    () => allTournamentsIds.filter((id) => tournamentIds.includes(id)),
    [tournamentIds, allTournamentsIds]
  );
  // validated tournaments
  const activeTournaments = useTournamentsByIds(
    activeTournamentsIds,
    serviceId
  );

  const activeSport = pathActiveSport ?? filterActiveSport;
  const { sportId: activeSportId } = activeSport ?? {};
  const selectedCategoryId =
    activeCategoryId ??
    tournament?.categoryId ??
    activeTournaments[0]?.categoryId;

  return useMemo(
    () => ({
      selectedSportId: activeSportId,
      selectedCategoryId,
      selectedTournamentsIds: activeTournamentIds
    }),
    [selectedCategoryId, activeTournamentIds, activeSportId]
  );
};
