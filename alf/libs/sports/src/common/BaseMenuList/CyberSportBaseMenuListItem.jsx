import { CyberSportCategories } from '../CyberSportCategories';
import { CyberSportSportItem } from '../CyberSportSportItem';

import styles from './index.module.css';

// actual: category + tournaments, displayed as: sport + categories
export const CyberSportBaseMenuListItem = ({
  category,
  tournamentId,
  activeSportId,
  isVisibleCurrentCategories,
  setIsVisibleCurrentCategories,
  showCategories,
  basePath,
  countable,
  showPinIcon,
  categoryRoute,
  categoriesWithIcon
}) => {
  const getIsSameSport = (sportId) => sportId === activeSportId;
  const { sportId, sportSlug } = category;
  const isSameSport = getIsSameSport(sportId);

  return (
    <>
      <CyberSportSportItem
        sport={category}
        isExpanded={isVisibleCurrentCategories}
        toggleMenu={() =>
          setIsVisibleCurrentCategories(
            isSameSport ? !isVisibleCurrentCategories : true
          )
        }
        basePath={basePath}
        isActive={isSameSport}
        withCounter={countable && (!isSameSport || !showCategories)}
        withExpandIcon={isSameSport && showCategories}
        showPinIcon={showPinIcon}
      />
      {showCategories && isSameSport && isVisibleCurrentCategories && (
        <div
          data-role={`categories-list-${sportId}`}
          className={styles.wrapper}
        >
          <CyberSportCategories
            activeTournamentId={tournamentId}
            categoryRoute={categoryRoute}
            categoryId={sportSlug}
            withIcon={categoriesWithIcon}
          />
        </div>
      )}
    </>
  );
};
