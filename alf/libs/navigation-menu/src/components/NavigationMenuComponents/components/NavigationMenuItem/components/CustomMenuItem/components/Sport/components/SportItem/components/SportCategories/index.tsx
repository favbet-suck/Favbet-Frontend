import { useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useCategoriesBySportId } from '@namespace/sports/src/store';
import { ServiceId } from '@namespace/sports/src/store/types';
import { Category } from '@namespace/sports/src/store/types/category';
import { DropdownCollapsibleContainer } from '../../../../../../../../../../../../common/DropdownCollapsibleContainer';
import { CategoryItem } from './components/CategoryItem';
import { SportTournaments } from './components/SportTournaments';

import styles from './index.module.css';

export const SportCategories = ({
  selectedSportId,
  selectedCategoryId,
  selectedTournamentsIds,
  serviceId,
  isCategoriesExpanded,
  sportSlug,
  baseCategoryUrl,
  baseTournamentsUrl,
  isShowSportIconInsteadOfFlagIcon,
  onCategoryClick,
  onSportTournamentClick
}: {
  selectedSportId: number;
  selectedCategoryId: number;
  selectedTournamentsIds: number[];
  serviceId: ServiceId;
  isCategoriesExpanded: boolean;
  sportSlug: string;
  baseCategoryUrl?: string;
  baseTournamentsUrl?: string;
  isShowSportIconInsteadOfFlagIcon?: boolean;
  onCategoryClick: (category: Category) => void;
  onSportTournamentClick?: (tournamentId: number) => void;
}) => {
  const [isTournamentsExpanded, setIsTournamentsExpanded] = useState(true);
  const { preMatchCategory } = useGeneralRoutes();

  const preMatchCategoryUrl = `${preMatchCategory}/${sportSlug}`;

  const categoriesBySportId = useCategoriesBySportId(
    selectedSportId,
    serviceId
  ) as Category[];

  useEffect(() => {
    setIsTournamentsExpanded(true);
  }, [selectedCategoryId]);

  const onCategoryClickHandler = (category: Category) => {
    onCategoryClick(category);
    setIsTournamentsExpanded(!isTournamentsExpanded);
  };

  return (
    <DropdownCollapsibleContainer
      className={styles.categoriesWrapper}
      isOpen={isCategoriesExpanded && categoriesBySportId.length > 0}
    >
      {categoriesBySportId.map((category) => {
        const categoryUrl = `${baseCategoryUrl || preMatchCategoryUrl}/${category.categoryId}`;

        return (
          <Box direction="column" key={category.categoryId}>
            <CategoryItem
              key={category.categoryId}
              categoryId={category.categoryId}
              categoryName={category.categoryName}
              countryId={category.countryId}
              eventCount={category.eventCount}
              link={categoryUrl}
              isHighlighted={selectedCategoryId === category.categoryId}
              isDropdonwIconShown={selectedCategoryId === category.categoryId}
              isTournamentsExpanded={isTournamentsExpanded}
              isShowSportIconInsteadOfFlagIcon={
                isShowSportIconInsteadOfFlagIcon
              }
              onClick={() => onCategoryClickHandler(category)}
            />
            {selectedCategoryId === category.categoryId && (
              <SportTournaments
                isTournamentsExpanded={isTournamentsExpanded}
                serviceId={serviceId}
                selectedCategoryId={selectedCategoryId}
                selectedTournamentsIds={selectedTournamentsIds}
                sportSlug={sportSlug}
                categoryUrl={categoryUrl}
                baseTournamentsUrl={
                  baseTournamentsUrl &&
                  `${baseTournamentsUrl}/${category.categoryId}`
                }
                onSportTournamentClick={onSportTournamentClick}
              />
            )}
          </Box>
        );
      })}
    </DropdownCollapsibleContainer>
  );
};
