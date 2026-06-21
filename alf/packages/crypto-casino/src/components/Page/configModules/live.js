import { SPORT_PREFIX } from '../../../constants';
import liveAll from '../pages/live-all.json';
import liveCalendar from '../pages/live-calendar.json';
import liveEvent from '../pages/live-event.json';
import liveFavorites from '../pages/live-favorites.json';
import liveSport from '../pages/live-sport.json';

export default {
  [`/live${SPORT_PREFIX}`]: liveSport,
  [`/live${SPORT_PREFIX}/all`]: liveAll,
  [`/live${SPORT_PREFIX}/event`]: liveEvent,
  [`/live${SPORT_PREFIX}/favorites`]: liveFavorites,
  [`/live${SPORT_PREFIX}/calendar`]: liveCalendar
};
