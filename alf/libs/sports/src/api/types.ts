import type {
  CategoryId,
  CountryId,
  Lang,
  ServiceId,
  SportId,
  TournamentId
} from '../store/types';

export type GetCategoriesTournamentsArgs = {
  lang: Lang;
  serviceId: ServiceId;
  tzDiff?: number;
  date?: string;
  timeRange?: string;
  startDate?: string;
  endDate?: string;
};

export type GetCategoriesArgs = GetCategoriesTournamentsArgs & {
  sportIds: SportId[];
};

export type GetTournamentsArgs = GetCategoriesTournamentsArgs & {
  sportId: SportId;
};

export type UnparsedCategory = {
  categoryId: CategoryId;
  categoryIsSummaries?: boolean | null;
  categoryName: string;
  categoryWeigh: number;
  countryId: CountryId;
  eventCount: number;
  sportId: SportId;
};

export type UnparsedTournament = {
  categoryId: CategoryId;
  eventCount: number;
  sportId: SportId;
  tournamentId: TournamentId;
  tournamentIsSummaries: boolean;
  tournamentName: string;
  tournamentWeigh: number;
};
