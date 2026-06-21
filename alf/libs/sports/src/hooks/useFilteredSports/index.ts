import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { useSportsbookStore } from '../../store';
import type { ServiceId, SportId } from '../../store/types';

// todo refactor: 1) move to selectors 2) useComputedSelector (when it's done)
export const useFilteredSports = (serviceId: ServiceId) => {
  const sports = useSportsbookStore('sports');
  const { sportIds = [] }: { sportIds: SportId[] } = useComponentConfig();
  const sportsByService = useMemo(
    () => sports[serviceId] || [],
    [serviceId, sports]
  );

  return useMemo(() => {
    if (!isEmpty(sportsByService) && !isEmpty(sportIds)) {
      return sportsByService.filter(({ sportId }) =>
        sportIds.includes(sportId)
      );
    }
    return sportsByService;
  }, [sportIds, sportsByService]);
};
