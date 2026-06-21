import betsFromExternal from '../pages/bets-add-external.json';
import multiBetsFromExternal from '../pages/multi-bets-add-external.json';
import sportsCategory from '../pages/sports-category.json';
import sportsCustomFilter from '../pages/sports-custom-filter.json';
import sportsEvent from '../pages/sports-event.json';
import sportsFavorites from '../pages/sports-favorites.json';
import sportsFilter from '../pages/sports-filter.json';
import sportsLobby from '../pages/sports-lobby.json';
import sportsMultipleDay from '../pages/sports-multiple-day.json';
import sportsSearch from '../pages/sports-search.json';
import sportsSport from '../pages/sports-sport.json';
import sportsStatistics from '../pages/sports-statistics.json';
import sportsTop from '../pages/sports-top.json';
import sportsTournament from '../pages/sports-tournament.json';

export default {
  '/sports': sportsLobby,
  '/sports/sport': sportsSport,
  '/sports/category': sportsCategory,
  '/sports/tournament': sportsTournament,
  '/sports/event': sportsEvent,
  '/sports/top': sportsTop,
  '/sports/search': sportsSearch,
  '/sports/redirect/bet': betsFromExternal,
  '/sports/redirect/multi-bet': multiBetsFromExternal,
  '/sports/multiple-day': sportsMultipleDay,
  '/sports/favorites': sportsFavorites,
  '/sports/filter': sportsFilter,
  '/sports/custom-filter': sportsCustomFilter,
  '/sports/statistics': sportsStatistics
};
