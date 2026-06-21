import { SPORT_PREFIX } from '../../../constants';
import sportsCategory from '../pages/sports-category.json';
import sportsEvent from '../pages/sports-event.json';
import sportsFavorites from '../pages/sports-favorites.json';
import sportsFilter from '../pages/sports-filter.json';
import sportsLobby from '../pages/sports-lobby.json';
import sportsMultipleDay from '../pages/sports-multiple-day.json';
import sportsSport from '../pages/sports-sport.json';
import sportsTop from '../pages/sports-top.json';
import sportsTournament from '../pages/sports-tournament.json';

export default {
  [`/sports${SPORT_PREFIX}`]: sportsLobby,
  [`/sports${SPORT_PREFIX}/sport`]: sportsSport,
  [`/sports${SPORT_PREFIX}/category`]: sportsCategory,
  [`/sports${SPORT_PREFIX}/tournament`]: sportsTournament,
  [`/sports${SPORT_PREFIX}/event`]: sportsEvent,
  [`/sports${SPORT_PREFIX}/top`]: sportsTop,
  [`/sports${SPORT_PREFIX}/multiple-day`]: sportsMultipleDay,
  [`/sports${SPORT_PREFIX}/favorites`]: sportsFavorites,
  [`/sports${SPORT_PREFIX}/filter`]: sportsFilter
};
