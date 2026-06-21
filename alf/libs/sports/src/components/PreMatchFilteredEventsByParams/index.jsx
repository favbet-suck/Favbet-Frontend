import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { MODE } from '../../constants';
import { useGetFilterParams } from '../../hooks/useGetFilterParams';
import PreMatchFilteredEvents from '../PreMatchFilteredEvents';

const PreMatchFilteredEventsByParams = ({ id }) => {
  const { replace } = useHistory();
  const { config } = useConfig(id);
  const { filterPathname } = config;

  const { preMatchFilter, preMatchLobby } = useGeneralRoutes();
  const { sportSlug, categoryIds, tournamentIds, isValidPath } =
    useGetFilterParams(filterPathname || preMatchFilter, MODE.PRE_MATCH);

  const tournamentIdsLength = tournamentIds.length;

  useEffect(() => {
    if (!tournamentIdsLength && isValidPath) {
      replace(preMatchLobby);
    }
  }, [tournamentIdsLength, replace, preMatchLobby, isValidPath]);

  return (
    <PreMatchFilteredEvents
      id={id}
      sportName={sportSlug}
      categoryIds={!isEmpty(categoryIds) ? categoryIds : []}
      tournamentIds={!isEmpty(tournamentIds) ? tournamentIds : []}
    />
  );
};

export default PreMatchFilteredEventsByParams;
