import liveCasino from '../pages/casino-live.json';
import casinoLiveLauncher from '../pages/casino-live-launch.json';
import casinoLiveLaunchRedirect from '../pages/casino-live-launch-redirect.json';
import casinoLivePlay from '../pages/casino-live-play.json';
import casinoLiveSearch from '../pages/casino-live-search.json';

export default {
  '/live-casino': liveCasino,
  '/live-casino/show-game': casinoLivePlay,
  '/live-casino/launch': casinoLiveLauncher,
  '/live-casino/launch-redirect': casinoLiveLaunchRedirect,
  '/live-casino/search': casinoLiveSearch
};
