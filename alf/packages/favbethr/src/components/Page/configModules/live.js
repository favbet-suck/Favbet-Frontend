import liveAll from '../pages/live-all.json';
import liveEvent from '../pages/live-event.json';
import liveFavorites from '../pages/live-favorites.json';
import liveSport from '../pages/live-sport.json';

export default {
  '/live': liveSport,
  '/live/all': liveAll,
  '/live/event': liveEvent,
  '/live/favorites': liveFavorites
};
