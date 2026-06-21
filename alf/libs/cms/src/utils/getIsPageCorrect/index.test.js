import { getIsPageCorrect } from './index';

describe('getIsPageCorrect', () => {
  const configNoRoutes = {
    general: {
      pageConfig: {
        pageName: 'cybersport',
        pageTitle: 'category',
        pageNameTranslation: 'head.title',
        pageTitleTranslation: 'head.title',
        userGroup: 'all',
        userSegments: [],
        metaDescription: null,
        canonicalTag: []
      }
    }
  };

  // no routes in single route page like PO
  const strictRoutesConfigPO = {
    general: {
      pageConfig: {
        userSegments: ['user'],
        pageTitleTranslation: 'head.title',
        showDepositButtonIfCannotDeposit: true,
        isDisplayFullNameOnPage: false
      }
    }
  };

  // multiple valid routes in multi route page like casino
  const strictRoutesConfigCasino = {
    general: {
      pageConfig: {
        pageName: 'casino-gm',
        pageTitle: 'casino',
        pageTitleTranslation: 'head.title',
        userSegments: [],
        metaDescription: null,
        canonicalTag: [],
        routes: [
          {
            path: '/'
          },
          {
            path: '/casino/:categoryId/'
          },
          {
            path: '/casino/:providerId/all/'
          },
          {
            path: '/casino/collections/:collectionId/'
          }
        ]
      }
    }
  };

  it('should return true when no routes is missing in config', () => {
    const pathname = '/e-sports/no-optional-params/';
    const result = getIsPageCorrect(pathname, {
      path: '/e-sports/no-optional-params/',
      ...configNoRoutes
    });

    expect(result).toBe(true);
  });

  it('should return true when config is undefined', () => {
    const pathname = '/some-page/';
    const result = getIsPageCorrect(pathname, undefined);

    expect(result).toBe(true);
  });

  describe('strict routing via "routes"', () => {
    beforeAll(() => {
      import.meta.env.REACT_APP_STRICT_ROUTING = 'true';
    });
    afterAll(() => {
      import.meta.env.REACT_APP_STRICT_ROUTING = 'false';
    });

    it('should return true when no routes but root path matches', () => {
      const pathname = '/personal-office/profile/data/';
      const result = getIsPageCorrect(pathname, {
        path: '/personal-office/profile/data',
        ...strictRoutesConfigPO
      });

      expect(result).toBe(true);
    });

    it("should return false when no routes and root path doesn't match", () => {
      const pathname = '/personal-office/profile/data/qwe/';
      const result = getIsPageCorrect(pathname, {
        path: '/personal-office/profile/data',
        ...strictRoutesConfigPO
      });

      expect(result).toBe(false);
    });

    it('should return true when one of routes matches path', () => {
      const pathname = '/casino/amusnet-interactive/all/';
      const result = getIsPageCorrect(pathname, {
        path: '/casino',
        ...strictRoutesConfigCasino
      });

      expect(result).toBe(true);
    });

    it('should return false when none of routes matches path', () => {
      const pathname = '/casino/amusnet-interactive/all/qwe/';
      const result = getIsPageCorrect(pathname, {
        path: '/casino',
        ...strictRoutesConfigCasino
      });

      expect(result).toBe(false);
    });
  });
});
