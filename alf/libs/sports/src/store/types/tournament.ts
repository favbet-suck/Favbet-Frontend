import type {
  CategoryId,
  EntityNode,
  ServiceId,
  SportId,
  TournamentId
} from './base';

export type Tournament = {
  tournamentId: TournamentId;
  categoryId: CategoryId;
  eventCount: number;
  sportId: SportId;
  tournamentIsSummaries?: boolean | null;
  tournamentName: string;
  tournamentWeigh: number;
};

export type TournamentNode = EntityNode<TournamentId, Tournament>;

export type TournamentsIdsBySportId = {
  [sportKey in SportId]: {
    [key in ServiceId]: TournamentId[];
  };
};

export type MixedTournament = Tournament & {
  categoryId: CategoryId;
  categoryName: string;
};

export type MaybeTournament = Tournament | Record<string, undefined>;
