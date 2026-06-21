import type { RefObject } from 'react';
import { isEmpty } from 'lodash-es';
import { assocPath, pathOr, propEq } from 'ramda';
import { getPopularBetsEvents } from '../../../api/getPopularBetsEvents';
import { setEvents } from '../../reducers/sports';
import { useSportsbookStore } from '../../store';
import type { CategoryId, PopularBetEventsNode, SportId } from '../../types';

const { getState, setState } = useSportsbookStore;

export const fetchPopularBetsEventsAction = async ({
  sportId,
  lineKey,
  categoryId,
  lang,
  lineKeyRef
}: {
  sportId: SportId;
  lineKey: string;
  categoryId?: CategoryId;
  lang: string;
  lineKeyRef?: RefObject<string | null>;
}) => {
  setState({ isLoadedPopularEvents: false });

  const { sports: loadedSports, lang: loadedSportsLang } = pathOr<
    Partial<PopularBetEventsNode>
  >({}, ['popularBetEvents', sportId])(getState());

  let isSportsCached = true;
  let sports = loadedSports;

  if (!sports || (sports && loadedSportsLang !== lang)) {
    isSportsCached = false;
    const data = await getPopularBetsEvents({
      sportId,
      lang
    });
    sports = data.sports;
  }

  // prevent setting non-actual data if we switched line before request ended
  if (lineKeyRef != null && lineKeyRef.current !== lineKey) {
    return;
  }

  if (!isEmpty(sports)) {
    const { events = [] } = sports[0];
    let currentEvents = [...events];

    // TODO: need to discuss about refactoring the response from api
    if (events[0]?.sportId !== sportId) {
      currentEvents = [];
    }
    if (categoryId) {
      currentEvents = currentEvents.filter(propEq(categoryId, 'categoryId'));
    }

    setEvents({ events: currentEvents, lineKey });

    if (!isSportsCached) {
      setState(assocPath(['popularBetEvents', sportId], { sports, lang }));
    }
  }

  setState({ isLoadedPopularEvents: true });
};
