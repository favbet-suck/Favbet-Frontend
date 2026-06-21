import { useEffect, useMemo } from 'react';
import { useComponentConfig } from '@namespace/cms';
import { IS_PRERENDER } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { LINE_KEY, MODE } from '../../constants';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { EventsMicrodata } from './EventsMicrodata';

const { FETCH_MICRODATA_TOP_EVENTS } = sportsbookActions;

export const TopEventsMicrodata = () => {
  const { isPrerenderOnly = true } = useComponentConfig();
  const topEvents = useSportsbookStore('topEvents');
  const { f, language: lang } = useI18n();
  const allData = useMemo(
    () =>
      topEvents.reduce(
        (acc, { events = [], tournaments = [] }) => ({
          events: acc.events.concat(events),
          tournaments: acc.tournaments.concat(tournaments)
        }),
        { events: [], tournaments: [] }
      ),
    [topEvents]
  );
  const isRender = !isPrerenderOnly || (isPrerenderOnly && IS_PRERENDER);

  useEffect(() => {
    if (isRender) {
      FETCH_MICRODATA_TOP_EVENTS({
        events: allData.events,
        tournaments: allData.tournaments,
        lang,
        serviceId: MODE.PRE_MATCH,
        lineKey: LINE_KEY.TOP_EVENTS
      });
    }
  }, [lang, f, topEvents, isRender, allData.events, allData.tournaments]);

  return isRender && <EventsMicrodata lineKey={LINE_KEY.TOP_EVENTS} />;
};
