import { scrollTo } from '@namespace/helpers';
import { useCategory, useTournament } from '../../store';
import { MenuItem } from '../MenuItem';

const onClick = () => scrollTo();

export const Tournament = ({
  tournamentId,
  isActive,
  serviceId,
  basePath,
  className = ''
}) => {
  const { tournamentName, categoryId, eventCount } = useTournament(
    tournamentId,
    serviceId
  );
  const { countryId } = useCategory(categoryId, serviceId);

  return (
    <MenuItem
      name={tournamentName}
      to={`${basePath}/${tournamentId}`}
      className={className}
      withCounter={true}
      countryId={countryId}
      onClick={onClick}
      count={eventCount}
      isActive={isActive}
      withPinIcon={false}
      dataAttr={{ 'data-role': `tournament-id-${tournamentId}` }}
    />
  );
};
