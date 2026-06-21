import { SiteSettingsContext } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useAffiliateLink } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getCookie: jest.fn().mockReturnValue(''),
  getLocalStorageValue: jest.fn().mockReturnValue(''),
  setCookie: jest.fn(),
  getCountryIdFromCookie: jest.fn().mockReturnValue(null),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  COOKIES_KEYS: {
    B_TAG: 'b_tag'
  },
  LOCAL_STORAGE_KEYS: {
    AFFILIATE_COOKIES: 'affiliate_cookies'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  COOKIE_MANAGEMENT_TYPES: {
    NECESSARY: 'necessary',
    FUNCTIONAL: 'functional',
    ANALYTICAL: 'analytical'
  },
  SEGMENT_FIELDS: {},
  setLocalStorageValue: jest.fn(),
  removeLocalStorageItem: jest.fn()
}));

const mockWindowLocationReplace = jest.fn();
beforeAll(() => {
  Object.defineProperty(window, 'location', {
    writable: true,
    value: { ...window.location, replace: mockWindowLocationReplace }
  });
});

const mockUseHistory = jest.fn();

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: jest.fn(() => ({
    search: ''
  })),
  useHistory: jest.fn(() => ({ push: mockUseHistory }))
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ search: '' }))
}));

describe('useAffiliateLink', () => {
  it('does not redirect when no search params', () => {
    (useLocation as jest.Mock).mockReturnValue({ search: '' });

    global.renderHookWithProps({
      providers: [
        {
          providerComponent: SiteSettingsContext.Provider,
          value: [
            {
              siteConfig: {
                affiliateLink: [
                  { parameter: 'type_r', cookieName: 'type_r' },
                  { parameter: 'b_tag', cookieName: 'b_tag' },
                  { parameter: 'Btag', cookieName: 'b_tag' }
                ]
              }
            },
            {}
          ]
        }
      ],
      getHook: () => useAffiliateLink()
    });

    expect(mockUseHistory).toHaveBeenCalledTimes(0);
    expect(mockWindowLocationReplace).toHaveBeenCalledTimes(0);
  });

  it('push to redirect link (domain name the same) useAffiliateLink', () => {
    (useLocation as jest.Mock).mockReturnValue({
      search:
        '?type_r=ia&Btag=a_754b_1858c_sweukrzlod_AffiliateId=141&link=https://www.favbet.com/uk/sports/'
    });

    global.renderHookWithProps({
      providers: [
        {
          providerComponent: SiteSettingsContext.Provider,
          value: [
            {
              siteConfig: {
                affiliateLink: [
                  { parameter: 'type_r', cookieName: 'type_r' },
                  { parameter: 'b_tag', cookieName: 'b_tag' },
                  { parameter: 'Btag', cookieName: 'b_tag' }
                ]
              }
            },
            {}
          ]
        }
      ],
      getHook: () => useAffiliateLink()
    });

    expect(mockWindowLocationReplace).toHaveBeenCalledTimes(1);
  });
});
