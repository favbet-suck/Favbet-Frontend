import { renderHook } from '@testing-library/react';
import { useGetNativeAppRouteMap } from './index';

jest.mock('../../storeSettings', () => ({
  useGeneralRoutes: jest.fn(() => ({
    liveEvent: '/live/event',
    liveSport: '/live',
    liveSportAll: '/live/all',
    preMatchSport: '/sports/sport',
    preMatchEvent: '/sports/event',
    preMatchCategory: '/sports/category',
    preMatchTournament: '/sports/tournament',
    virtualSportsOneSport: '/virtual-sports/sport/local',
    games: '/casino',
    gamePreview: '/show-game',
    casinoLive: '/live-casino',
    promos: '/promos',
    promo: '/promos/promo',
    register: '/short-register',
    login: '/login'
  }))
}));

describe('useGetNativeAppRouteMap', () => {
  it('Should return correct route map', () => {
    const { result } = renderHook(() => useGetNativeAppRouteMap());

    expect(result.current).toEqual({
      '/live/event/:sportName/:eventId': 'live/open/event?id=:eventId',
      '/live/:sportName': 'live/open/sport?id=:sportName',
      '/live/all': 'live/open',
      '/sports/sport/:sportName':
        'prematch/open/categories?sport_id=:sportName',
      '/sports/event/:sportName/:eventId': 'prematch/open/event?id=:eventId',
      '/sports/category/:sportName/:categoryId':
        'prematch/open/tournaments?category_id=:categoryId&sport_id=:sportName',
      '/sports/tournament/:sportName/:tournamentId':
        'prematch/open/tournament/events/?sport_id=:sportName&tournament_id=:tournamentId',
      '/casino': 'casino/open',
      '/casino/:provider/:category': 'casino/open/provider?service=:provider',
      '/casino/:category': 'casino/open/category?category=:category',
      '/casino/show-game/:service/:game':
        'casino/open/game?game=:game&service=:service',
      '/live-casino': 'live-casino/open',
      '/live-casino/:provider/:category':
        'live-casino/open/provider?service=:provider',
      '/live-casino/:category': 'live-casino/open/category?category=:category',
      '/live-casino/show-game/:service/:game':
        'live-casino/open/game?game=:game&service=:service',
      '/promos': 'promo/open',
      '/promos/promo/:promo': 'promo/details?promo=:promo',
      '/tv-bet': 'tvbet/open',
      '/bet-games': 'betgames/open',
      '/lottery': 'loto/open',
      '/keno': 'keno/open',
      '/aviator': 'aviator/open',
      '/short-register': 'registration/open',
      '/login': 'quick-login/open',
      '/personal-office/balance': 'balance/open',
      '/personal-office/quick-deposit': 'quick-deposit/open',
      '/virtual-sports/sport/local/:provider/:id/:categoryId/:gameId/':
        ':provider/open/game?game=:gameId'
    });
  });
});
