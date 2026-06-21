import { getThemesComponent } from '@namespace/themes';
import { TournamentHeader as DefaultTournamentHeader } from './Header';

export const TournamentHeader = getThemesComponent(
  DefaultTournamentHeader,
  'TournamentHeader'
);
