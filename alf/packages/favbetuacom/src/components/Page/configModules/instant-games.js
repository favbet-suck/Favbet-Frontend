import instantGames from '../pages/instant-games.json';
import instantGamesLauncher from '../pages/instant-games-launch.json';
import instantGamesLaunchRedirect from '../pages/instant-games-launch-redirect.json';
import instantGamesPreview from '../pages/instant-games-preview.json';
import instantGamesSearch from '../pages/instant-games-search.json';

export default {
  '/instant-games': instantGames,
  '/instant-games/show-game': instantGamesPreview,
  '/instant-games/launch': instantGamesLauncher,
  '/instant-games/launch-redirect': instantGamesLaunchRedirect,
  '/instant-games/search': instantGamesSearch
};
