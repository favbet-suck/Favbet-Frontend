import { isDetailsPage, isListPage, isPreMatchSportsPage } from './utils';

describe('isDetailsPage', () => {
  const routes = {
    preMatchEvent: '/pre-match',
    liveEvent: '/live'
  };

  test('returns true when pathname starts with preMatchEvent route', () => {
    const result = isDetailsPage('/pre-match/123', routes);
    expect(result).toBe(true);
  });

  test('returns true when pathname starts with liveEvent route', () => {
    const result = isDetailsPage('/live/456', routes);
    expect(result).toBe(true);
  });

  test('returns false when pathname does not match any route', () => {
    const result = isDetailsPage('/not-a-match', routes);
    expect(result).toBe(false);
  });

  test('returns false when pathname is empty', () => {
    const result = isDetailsPage('', routes);
    expect(result).toBe(false);
  });
});

describe('isPreMatchSportsPage', () => {
  const routes = {
    preMatchSport: '/sports/pre-match'
  };

  test('returns true when pathname starts with preMatchSport route', () => {
    const result = isPreMatchSportsPage('/sports/pre-match/789', routes);
    expect(result).toBe(true);
  });

  test('returns false when pathname does not start with preMatchSport route', () => {
    const result = isPreMatchSportsPage('/sports/live/456', routes);
    expect(result).toBe(false);
  });

  test('returns false when pathname is empty', () => {
    const result = isPreMatchSportsPage('', routes);
    expect(result).toBe(false);
  });
});

describe('isListPage', () => {
  const mockRoutes = {
    preMatchFavorites: '/prematch/favorites',
    preMatchSport: '/prematch/sport',
    liveFavorites: '/live/favorites',
    preMatchEvent: '/prematch/event',
    liveEvent: '/live/event',
    cyberSport: '/cyber',
    topEvents: '/top-events'
  };

  it('should return true for list pages', () => {
    const pages = [
      '/prematch/favorites',
      '/prematch/sport',
      '/live/favorites',
      '/cyber',
      '/top-events'
    ];

    pages.forEach((pathname) => {
      expect(isListPage(pathname, mockRoutes)).toBe(true);
    });
  });

  it('should return false for details pages', () => {
    const pages = [
      '/prematch/event/123',
      '/live/event/456',
      '/prematch/event',
      '/live/event'
    ];

    pages.forEach((pathname) => {
      expect(isListPage(pathname, mockRoutes)).toBe(false);
    });
  });
});
