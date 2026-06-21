import { scrollTo } from '@namespace/helpers';
import { useCyberSportTournament } from '../../store';
import { MenuItem } from '../MenuItem';

const onClick = () => scrollTo();

// it's an actual tournament displayed as a category
export const Category = ({
  categoryId,
  isActive,
  basePath,
  className = '',
  withIcon
}) => {
  const tournament = useCyberSportTournament(categoryId);

  if (tournament == null) {
    return null;
  }

  const { categoryName, countryId, eventCount } = tournament;

  return (
    <MenuItem
      key={categoryId}
      to={`${basePath}/${categoryId}`}
      className={className}
      withCounter={true}
      name={categoryName}
      countryId={countryId}
      onClick={onClick}
      count={eventCount}
      isActive={isActive}
      isCyberSport={true}
      withIcon={withIcon}
      dataAttr={{ 'data-role': `category-id-${categoryId}` }}
    />
  );
};
