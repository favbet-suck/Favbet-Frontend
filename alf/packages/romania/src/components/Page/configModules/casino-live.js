import liveCasino from '../pages/casino-live.json';
import casinoLiveLauncher from '../pages/casino-live-launch.json';
import casinoLivePreview from '../pages/casino-live-preview.json';
import casinoLiveSearch from '../pages/casino-live-search.json';

export default {
  '/casino-live': liveCasino,
  '/casino-live/show-game': casinoLivePreview,
  '/casino-live/launch': casinoLiveLauncher,
  '/casino-live/search': casinoLiveSearch
};
