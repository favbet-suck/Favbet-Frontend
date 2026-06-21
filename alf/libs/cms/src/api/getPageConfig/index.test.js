import { getConfigBatch, getFallbackConfig, getPageFromBatch } from './index';

const mockResponse = {
  '/sports': {
    path: '/sports',
    responseRootSports: 'responseRootSports',
    general: { pageConfig: {} }
  },
  '/sports/sport': {
    path: '/sports/sport',
    responseSport: 'responseSport',
    general: { pageConfig: {} }
  },
  '/sports/:id': {
    path: '/sports/:id',
    sportId: 'sportId',
    general: {
      pageConfig: {}
    }
  }
};

const FALLBACK_PAGES = {
  '/sports': {
    '/sports': {
      responseRootSports: 'responseRootSports',
      general: { pageConfig: {} }
    },
    '/sports/sport': {
      responseSport: 'responseSport',
      general: { pageConfig: {} }
    },
    '/sports/:id': {
      sportId: 'sportId',
      general: { pageConfig: {} }
    }
  },
  '/events': {
    '/events': 'eventsRoot'
  }
};

const FALLBACK_PAGES_WITH_PATH = {
  '/sports': {
    '/sports': {
      path: '/sports',
      responseRootSports: 'responseRootSports',
      general: { pageConfig: {} }
    },
    '/sports/sport': {
      path: '/sports/sport',
      responseSport: 'responseSport',
      general: { pageConfig: {} }
    },
    '/sports/:id': {
      path: '/sports/:id',
      sportId: 'sportId',
      general: { pageConfig: {} }
    }
  },
  '/events': {
    '/events': 'eventsRoot'
  }
};

const rootPath = '/sports';

jest.mock('../getBatchConfigFromCMS', () => ({
  getBatchConfigFromCMS: jest.fn(() => Promise.resolve(mockResponse))
}));

describe('Page/api/', () => {
  it('fallbacks should be applied to cms config batch', async () => {
    const res = { ...FALLBACK_PAGES[rootPath], ...mockResponse };
    const configBatch = await getConfigBatch({
      FALLBACK_PAGES,
      rootPath
    });
    expect(configBatch).toEqual(res);
  });

  it('response should overwrite fallbacks', async () => {
    const fallbacks = {
      '/sports': {
        '/sports': 'responseRootSports'
      }
    };
    const res = mockResponse;
    const configBatch = await getConfigBatch({
      FALLBACK_PAGES: fallbacks,
      rootPath
    });
    expect(configBatch).toEqual(res);
  });

  it('response should overwrite fallbacks: flatting', async () => {
    const fallbacks = {
      '/sports': { responseRootSports: 'responseRootSports' }
    };
    const expected = {
      '/sports': {
        path: '/sports',
        responseRootSports: 'responseRootSports',
        general: { pageConfig: {} }
      },
      '/sports/sport': {
        path: '/sports/sport',
        responseSport: 'responseSport',
        general: { pageConfig: {} }
      },
      '/sports/:id': {
        path: '/sports/:id',
        sportId: 'sportId',
        general: { pageConfig: {} }
      }
    };

    const result = await getConfigBatch({
      FALLBACK_PAGES: fallbacks,
      rootPath
    });

    expect(result).toEqual(expected);
  });

  it('should return config from sport page', () => {
    const pathname = '/sports/sport';
    const pageConfigData = getPageFromBatch(
      pathname,
      FALLBACK_PAGES_WITH_PATH[rootPath]
    );

    expect(pageConfigData).toEqual({
      path: '/sports/sport',
      responseSport: 'responseSport',
      general: {
        pageConfig: {}
      }
    });
  });

  it('should return config from :id page', () => {
    const pathname = '/sports/football';
    const pageConfigData = getPageFromBatch(
      pathname,
      FALLBACK_PAGES_WITH_PATH[rootPath]
    );

    expect(pageConfigData).toEqual({
      path: '/sports/:id',
      sportId: 'sportId',
      general: {
        pageConfig: {}
      }
    });
  });

  it('should return null for incorrect page', () => {
    const pathname = '/casino';
    const pageConfigData = getPageFromBatch(pathname, FALLBACK_PAGES[rootPath]);

    expect(pageConfigData).toEqual(null);
  });

  describe('getFallbackConfig: ', () => {
    it('should return configs when loadFallbackConfig resolves', async () => {
      const config = {
        '/path': {
          general: {
            pageConfig: {}
          },
          path: '/path'
        }
      };
      const mockModuleConfig = {
        '/path': () =>
          Promise.resolve({
            default: config
          })
      };

      const result = await getFallbackConfig({
        rootPath: '/path',
        FALLBACK_PAGES: mockModuleConfig
      });

      expect(result).toEqual({
        '/path': {
          path: '/path',
          general: {
            pageConfig: {}
          }
        }
      });
    });

    it('should return empty object when loadFallbackConfig rejects', async () => {
      const result = await getFallbackConfig({
        rootPath: '/somePath',
        FALLBACK_PAGES: { someKey: 'someValue' }
      });

      expect(result).toEqual({});
    });
  });
});
