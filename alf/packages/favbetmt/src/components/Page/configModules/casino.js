import casino from '../pages/casino.json';
import casinoLauncher from '../pages/casino-launch.json';
import casinoLaunchRedirect from '../pages/casino-launch-redirect.json';
import casinoLobby from '../pages/casino-lobby.json';
import casinoPreview from '../pages/casino-preview.json';
import casinoSearch from '../pages/casino-search.json';

export default {
  '/casino': casino,
  '/games/lobby': casinoLobby,
  '/casino/launch': casinoLauncher,
  '/casino/launch-redirect': casinoLaunchRedirect,
  '/casino/show-game': casinoPreview,
  '/casino/search': casinoSearch
};
