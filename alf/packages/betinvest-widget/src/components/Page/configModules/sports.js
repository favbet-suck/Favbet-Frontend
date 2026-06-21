import sportsCategory from '../pages/sports-category.json';
import sportsEvent from '../pages/sports-event.json';
import sportsFavorites from '../pages/sports-favorites.json';
import sportsFilter from '../pages/sports-filter.json';
import sportsLobby from '../pages/sports-lobby.json';
import sportsMultipleDay from '../pages/sports-multiple-day.json';
import sportsSearch from '../pages/sports-search.json';
import sportsSport from '../pages/sports-sport.json';
import sportsTop from '../pages/sports-top.json';
import sportsTournament from '../pages/sports-tournament.json';

export default {
  '/sports': sportsLobby,
  '/sports/sport': sportsSport,
  '/sports/category': sportsCategory,
  '/sports/event': sportsEvent,
  '/sports/top': sportsTop,
  '/sports/search': sportsSearch,
  '/sports/multiple-day': sportsMultipleDay,
  '/sports/tournament': sportsTournament,
  '/sports/favorites': sportsFavorites,
  '/sports/filter': sportsFilter
};
