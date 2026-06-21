import { useTournamentsByCategoryId } from '@namespace/sports/src/store';
import { ServiceId } from '@namespace/sports/src/store/types';
import { DropdownCollapsibleContainer } from '../../../../../../../../../../../../../../common/DropdownCollapsibleContainer';
import { TournamentItem } from './components/TournamentItem';

import styles from './index.module.css';

export const SportTournaments = ({
  isTournamentsExpanded,
  selectedCategoryId,
  serviceId,
  selectedTournamentsIds,
  sportSlug,
  categoryUrl,
  baseTournamentsUrl,
  onSportTournamentClick
}: {
  isTournamentsExpanded: boolean;
  selectedCategoryId: number;
  serviceId: ServiceId;
  selectedTournamentsIds: number[];
  sportSlug: string;
  categoryUrl: string;
  baseTournamentsUrl?: string;
  onSportTournamentClick?: (tournamentId: number) => void;
}) => {
  const categoryTournamentsIds = useTournamentsByCategoryId(
    selectedCategoryId,
    serviceId
  ) as number[];

  return (
    <DropdownCollapsibleContainer
      className={styles.tournamentsWrapper}
      isOpen={isTournamentsExpanded && categoryTournamentsIds.length > 0}
    >
      {categoryTournamentsIds.map((tournamentId) => (
        <TournamentItem
          key={tournamentId}
          tournamentId={tournamentId}
          serviceId={serviceId}
          selectedTournamentsIds={selectedTournamentsIds}
          sportSlug={sportSlug}
          baseTournamentsUrl={baseTournamentsUrl}
          categoryUrl={categoryUrl}
          onClick={onSportTournamentClick}
        />
      ))}
    </DropdownCollapsibleContainer>
  );
};
