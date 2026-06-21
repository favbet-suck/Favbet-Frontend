import cyberSport from '../pages/cybersport.json';
import cyberSportCategory from '../pages/cybersport-category.json';
import cyberSportFavorites from '../pages/cybersport-favorites.json';
import cyberSportTournament from '../pages/cybersport-tournament.json';

export default {
  '/cybersport': cyberSportCategory,
  '/cybersport/all': cyberSport,
  '/cybersport/tournament': cyberSportTournament,
  '/cybersport/favorites': cyberSportFavorites
};
