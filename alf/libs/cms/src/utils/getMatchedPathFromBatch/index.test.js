import { getMatchedPathFromBatch } from './index';

describe('getMatchedPathFromBatch', () => {
  const seoBatch = {
    '/sports/category/bandy/1103': {
      seoConfig: {
        pageTitle: 'title-sports-category-bandy-1103',
        metaDescription: 'descr-sports-category-bandy-1103',
        canonicalTag: []
      }
    },
    '/sports/event/:id/:id': {
      seoConfig: {
        pageTitle: 'title.sports.event.id.id',
        metaDescription: 'descr.sports.event.id.id',
        snippetId: '',
        canonicalTag: []
      }
    },
    '/sports/event/cricket/:id': {
      seoConfig: {
        pageTitle: 'seo.title.sports.event.cricket.id',
        metaDescription: 'seo.desc.sports.event.cricket.id',
        snippetId: 'content.event.cricket',
        canonicalTag: []
      }
    },
    '/sports/tournament/soccer/17409/': {
      seoConfig: {
        pageTitle: 'seo.title.sports.tournament.soccer.17409',
        metaDescription: 'seo.desc.sports.tournament.soccer.17409',
        canonicalTag: []
      }
    },
    '/sports/top/worldcup-women': {
      seoConfig: {
        pageTitle: 'seo.sports.top.worldcup-women.title',
        metaDescription: 'seo.sports.top.worldcup-women.desc',
        canonicalTag: []
      }
    }
  };

  it('should match correct path and return SEO template', () => {
    const routes = [
      {
        path: '/sports/category/bandy/1103',
        expected: '/sports/category/bandy/1103'
      },
      {
        path: '/sports/event/soccer/321312',
        expected: '/sports/event/:id/:id'
      },
      {
        path: '/sports/event/cricket/789',
        expected: '/sports/event/cricket/:id'
      },
      {
        path: '/sports/tournament/soccer/17409/',
        expected: '/sports/tournament/soccer/17409/'
      },
      {
        path: '/sports/top/worldcup-women',
        expected: '/sports/top/worldcup-women'
      }
    ];

    routes.forEach(({ path, expected }) => {
      const result = getMatchedPathFromBatch(seoBatch, path);
      expect(result).toEqual(expected);
    });
  });

  it('should return undefined for a non-existing path', () => {
    const path = '/test';
    const result = getMatchedPathFromBatch(seoBatch, path);
    expect(result).toBeUndefined();
  });
});
