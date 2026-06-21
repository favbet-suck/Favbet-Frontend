import { VERMANTIA_SPORT_ID } from '../../constants';

type FormatTournamentTitleInput = {
  isShowCategoryName: boolean;
  isShowTournamentName: boolean;
  categoryName: string;
  tournamentName: string;
  sportId: number | string;
  separator?: string;
};

export const formatTournamentTitle = ({
  isShowCategoryName,
  isShowTournamentName,
  categoryName,
  tournamentName,
  sportId,
  separator = ''
}: FormatTournamentTitleInput): string => `${isShowCategoryName ? `${categoryName} ` : ''}
${isShowCategoryName && isShowTournamentName ? `${separator} ` : ''}
${isShowTournamentName && sportId !== VERMANTIA_SPORT_ID ? tournamentName : ''}
`;
