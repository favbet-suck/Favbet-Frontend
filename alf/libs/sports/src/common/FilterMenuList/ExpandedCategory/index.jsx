import { useTournamentsByCategoryId } from '../../../store';
import { CategoryItem } from '../CategoryItem';
import { TournamentItem } from '../TournamentItem';

export const ExpandedCategory = ({
  serviceId,
  categoryId,
  showCategories,
  isActiveCategory,
  isCategoryExpandable,
  isExpandedCategory,
  onToggleCategory,
  onCategoryExpandClick,
  onTournamentClick,
  selectedTournamentsIds,
  isSingleTournament,
  isShowEventsCount,
  baseCategoryPath,
  baseTournamentPath
}) => {
  const categoryTournaments = useTournamentsByCategoryId(categoryId, serviceId);

  return (
    <div key={`categoryItem-${categoryId}`}>
      {showCategories && (
        <CategoryItem
          serviceId={serviceId}
          categoryId={categoryId}
          isActive={isActiveCategory}
          expandable={isCategoryExpandable}
          isExpanded={isExpandedCategory}
          onToggle={onToggleCategory}
          onExpandClick={onCategoryExpandClick}
          basePath={baseCategoryPath}
        />
      )}
      {isCategoryExpandable && isActiveCategory && isExpandedCategory && (
        <div>
          {categoryTournaments.map((tournamentId) => {
            const isActiveTournament =
              selectedTournamentsIds.includes(tournamentId);

            return (
              <TournamentItem
                key={tournamentId}
                serviceId={serviceId}
                tournamentId={tournamentId}
                categoryId={categoryId}
                isActive={isActiveTournament}
                multiple={!isSingleTournament}
                withCounter={isShowEventsCount}
                onClick={onTournamentClick}
                basePath={baseTournamentPath}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
