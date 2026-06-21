import liveAll from '../pages/live-all.json';
import liveCalendar from '../pages/live-calendar.json';
import liveEvent from '../pages/live-event.json';
import liveFavorites from '../pages/live-favorites.json';
import liveSport from '../pages/live-sport.json';

export default {
  '/in-play': liveSport,
  '/in-play/all': liveAll,
  '/in-play/event': liveEvent,
  '/in-play/favorites': liveFavorites,
  '/in-play/calendar': liveCalendar
};
