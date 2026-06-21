import { TOURNAMENT_CARD_SIZE } from '../constants';
import { TournamentFullWidthCard } from '../TournamentFullWidthCard';
import { TournamentSkinnyCard } from '../TournamentSkinnyCard';

const tournamentCardSizeMap = {
  [TOURNAMENT_CARD_SIZE.skinny]: TournamentSkinnyCard,
  [TOURNAMENT_CARD_SIZE.fullWidth]: TournamentFullWidthCard
};

export const TournamentItem = ({ cardSize, ...props }) => {
  const TournamentCurrentItem = tournamentCardSizeMap[cardSize];

  return <TournamentCurrentItem {...props} />;
};
