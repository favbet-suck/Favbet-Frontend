import { filter, lensProp, over, path, whereEq } from 'ramda';
import { getTopLiveEvents } from '../../../api/getTopLiveEvents';
import { setEvents } from '../../reducers/sports';
import { useSportsbookStore } from '../../store';

const { getState, subscribe } = useSportsbookStore;

export const fetchTopLiveEventsAction = async ({ language, lineKey }) => {
  const { events } = await getTopLiveEvents({ language });

  const setOptimizedEvents = () => {
    const { headGroups } = getState();

    const optimizedEvents = events.map((event) => {
      const { sportId } = event;
      const topHeadGroup = path([sportId, 0])(headGroups);

      if (!topHeadGroup) {
        return event;
      }

      const { marketTemplateId, resultTypeId } = topHeadGroup;

      return over(
        lensProp('headMarkets'),
        filter(whereEq({ marketTemplateId, resultTypeId }))
      )(event);
    });

    setEvents({
      events: optimizedEvents,
      lineKey
    });
  };

  if (path(['sportDataState', 'isLoaded'], getState())) {
    setOptimizedEvents();
  } else {
    const unsub = subscribe(
      path(['sportDataState', 'isLoaded']),
      (isLoaded) => {
        if (!isLoaded) {
          return;
        }

        setOptimizedEvents();

        unsub();
      }
    );
  }
};
