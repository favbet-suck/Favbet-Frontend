import { mergePageConfigOnPlex } from './index';

describe('mergePageConfigOnPlex', () => {
  const mockFallbackConfig = {
    path: '/sports',
    general: {
      pageConfig: {
        pageName: 'sports',
        pageTitle: 'Sports Page',
        pageTitleTranslation: 'head.title',
        metaDescription: 'Sports page description',
        userSegments: ['sports-users'],
        canonicalTag: ['/sports'],
        snippetId: 'sports-snippet',
        robots: 'index,follow',
        backgroundImage: '/bg.jpg',
        backgroundColor: '#ffffff',
        seoTemplates: ['template1']
      }
    },
    desktop: {
      layout: {
        type: 'twoColumn',
        columns: [['comp1'], ['comp2']],
        columnsWithIndependentScroll: [],
        stickyComponents: []
      },
      components: {
        comp1: { type: 'header', id: 'comp1' },
        comp2: { type: 'content', id: 'comp2' }
      },
      pageConfig: {
        isHeaderVisible: true,
        isFooterVisible: false,
        isNavMenuVisible: true
      },
      headerColorScheme: 'dark'
    },
    mobile: {
      layout: {
        type: 'oneColumn',
        columns: [['comp3']],
        columnsWithIndependentScroll: [],
        stickyComponents: []
      },
      components: {
        comp3: { type: 'mobile-header', id: 'comp3' }
      },
      pageConfig: {
        isHeaderVisible: false,
        isFooterVisible: true,
        isNavMenuVisible: false
      },
      headerColorScheme: 'light'
    }
  };

  it('should return null when fallbackConfig is undefined', () => {
    const result = mergePageConfigOnPlex(undefined, 'mobile');
    expect(result).toBeNull();
  });

  it('should merge general and desktop configs correctly', () => {
    const result = mergePageConfigOnPlex(mockFallbackConfig, 'desktop');

    expect(result).toEqual({
      pageUrl: '/sports',
      name: 'sports',
      title: 'Sports Page',
      titleTranslation: 'head.title',
      snippetId: 'sports-snippet',
      robots: 'index,follow',
      metaDescription: 'Sports page description',
      userSegments: ['sports-users'],
      canonicalTag: ['/sports'],
      backgroundImage: '/bg.jpg',
      backgroundColor: '#ffffff',
      layout: {
        type: 'twoColumn',
        columns: [['comp1'], ['comp2']],
        columnsWithIndependentScroll: [],
        stickyComponents: []
      },
      components: {
        comp1: { type: 'header', id: 'comp1' },
        comp2: { type: 'content', id: 'comp2' }
      },
      headerColorScheme: 'dark',
      headerVisible: true,
      footerVisible: true,
      navMenuVisible: true,
      seoTemplates: ['template1'],
      isDisplayFullNameOnPage: false,
      isFixedContentVisible: false,
      hasCreateWallet: false,
      showDepositButtonIfCannotDeposit: false,
      routes: [],
      showOUGTaxInfo: false,
      taxComponent: ''
    });
  });

  it('should merge general and mobile configs correctly', () => {
    const result = mergePageConfigOnPlex(mockFallbackConfig, 'mobile');

    expect(result).toEqual({
      pageUrl: '/sports',
      name: 'sports',
      title: 'Sports Page',
      titleTranslation: 'head.title',
      snippetId: 'sports-snippet',
      robots: 'index,follow',
      metaDescription: 'Sports page description',
      userSegments: ['sports-users'],
      canonicalTag: ['/sports'],
      backgroundImage: '/bg.jpg',
      backgroundColor: '#ffffff',
      layout: {
        type: 'oneColumn',
        columns: [['comp3']],
        columnsWithIndependentScroll: [],
        stickyComponents: []
      },
      components: {
        comp3: { type: 'mobile-header', id: 'comp3' }
      },
      headerColorScheme: 'light',
      headerVisible: true,
      footerVisible: true,
      navMenuVisible: true,
      seoTemplates: ['template1'],
      isDisplayFullNameOnPage: false,
      isFixedContentVisible: false,
      hasCreateWallet: false,
      showDepositButtonIfCannotDeposit: false,
      routes: [],
      showOUGTaxInfo: false,
      taxComponent: ''
    });
  });

  it('should use default values when general config is empty', () => {
    const minimalConfig = {
      path: '/minimal',
      general: {},
      desktop: {}
    };

    const result = mergePageConfigOnPlex(minimalConfig, 'desktop');

    expect(result).toEqual({
      pageUrl: '/minimal',
      name: '',
      title: '',
      titleTranslation: '',
      snippetId: '',
      robots: '',
      metaDescription: '',
      userSegments: [],
      canonicalTag: [],
      backgroundImage: '',
      backgroundColor: '',
      layout: {
        type: 'oneColumn',
        columns: [[]],
        columnsWithIndependentScroll: [],
        stickyComponents: []
      },
      components: {},
      headerColorScheme: '',
      headerVisible: true,
      footerVisible: true,
      navMenuVisible: true,
      seoTemplates: [],
      isDisplayFullNameOnPage: false,
      isFixedContentVisible: false,
      hasCreateWallet: false,
      showDepositButtonIfCannotDeposit: false,
      routes: [],
      showOUGTaxInfo: false,
      taxComponent: ''
    });
  });

  it('should use default values when boolean fields are undefined', () => {
    const configWithUndefinedBooleans = {
      path: '/sports/sport',
      general: {},
      desktop: {
        pageConfig: {}
      }
    };

    const result = mergePageConfigOnPlex(
      configWithUndefinedBooleans,
      'desktop'
    );

    expect(result.headerVisible).toBe(true);
    expect(result.footerVisible).toBe(true);
    expect(result.navMenuVisible).toBe(true);
  });

  it('should handle null and undefined pageConfig correctly', () => {
    const configWithNullPageConfig = {
      path: '/sports/sport',
      general: {},
      desktop: {
        pageConfig: null
      }
    };

    const result = mergePageConfigOnPlex(configWithNullPageConfig, 'desktop');

    expect(result.headerVisible).toBe(true);
    expect(result.footerVisible).toBe(true);
    expect(result.navMenuVisible).toBe(true);
  });

  it('should handle missing general section', () => {
    const configWithoutGeneral = {
      path: '/sports/sport',
      desktop: {
        layout: { type: 'custom' },
        components: { comp1: { type: 'test' } }
      }
    };

    const result = mergePageConfigOnPlex(configWithoutGeneral, 'desktop');

    expect(result.pageUrl).toBe('/sports/sport');
    expect(result.name).toBe('');
    expect(result.layout.type).toBe('custom');
  });

  it('should handle missing platform section', () => {
    const configWithoutPlatform = {
      path: '/sports/sport',
      general: {
        pageConfig: {
          pageName: 'sports'
        }
      }
    };

    const result = mergePageConfigOnPlex(configWithoutPlatform, 'desktop');

    expect(result.name).toBe('sports');
    expect(result.layout).toEqual({
      type: 'oneColumn',
      columns: [[]],
      columnsWithIndependentScroll: [],
      stickyComponents: []
    });
    expect(result.components).toEqual({});
  });
});
