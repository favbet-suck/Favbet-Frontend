import { isEmpty } from 'lodash-es';
import { useConfig } from '@namespace/cms';
import PreMatchFilteredEvents from '../PreMatchFilteredEvents';

const PreMatchFilteredEventsByConfig = ({ id }) => {
  const { config } = useConfig(id);
  const { sportSlug: sportName = '', categoryIds, tournamentsIds } = config;

  return (
    <PreMatchFilteredEvents
      id={id}
      lineKey={`${sportName}${categoryIds.join(',')}${tournamentsIds.join(
        ','
      )}`}
      sportName={sportName}
      categoryIds={!isEmpty(categoryIds) ? categoryIds : []}
      configTournamentIds={!isEmpty(tournamentsIds) ? tournamentsIds : []}
    />
  );
};

export default PreMatchFilteredEventsByConfig;
