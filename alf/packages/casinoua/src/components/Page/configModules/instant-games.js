import instantGames from '../pages/instant-games.json';
import instantGamesLaunchRedirect from '../pages/instant-games-launch-redirect.json';
import instantGamesPreview from '../pages/instant-games-preview.json';
import instantGamesSearch from '../pages/instant-games-search.json';

export default {
  '/instant-games': instantGames,
  '/instant-games/show-game': instantGamesPreview,
  '/instant-games/launch-redirect': instantGamesLaunchRedirect,
  '/instant-games/search': instantGamesSearch
};
