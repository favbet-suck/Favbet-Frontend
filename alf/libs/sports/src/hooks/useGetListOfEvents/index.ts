import { useCallback, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { sportsbookActions, type TopEventTournament } from '../../store';
import { EventId, LineKey, ServiceId } from '../../store/types';

const { FETCH_LIST_OF_EVENTS } = sportsbookActions;

export const useGetListOfEvents = () => {
  const { language: lang } = useI18n();
  const [isLoading, setIsLoading] = useState(true);

  const fetchEvents = useCallback(
    async (params: {
      eventIds: EventId[];
      serviceId: ServiceId;
      lineKey: LineKey;
      tournaments?: TopEventTournament[];
    }) => {
      await FETCH_LIST_OF_EVENTS({
        ...params,
        lang
      });

      setIsLoading(false);
    },
    [lang]
  );

  return {
    isLoading,
    fetchEvents
  };
};
