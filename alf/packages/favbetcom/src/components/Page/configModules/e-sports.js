import cyberSport from '../pages/cybersport.json';
import cyberSportCategory from '../pages/cybersport-category.json';
import cyberSportFavorites from '../pages/cybersport-favorites.json';
import cyberSportTournament from '../pages/cybersport-tournament.json';

export default {
  '/e-sports': cyberSportCategory,
  '/e-sports/all': cyberSport,
  '/e-sports/tournament': cyberSportTournament,
  '/e-sports/favorites': cyberSportFavorites
};
