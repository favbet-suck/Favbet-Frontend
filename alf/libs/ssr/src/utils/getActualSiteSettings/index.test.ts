import type {
  SiteSettings,
  SiteSettingsRaw
} from '@namespace/cms/src/storeSettings';
import { siteSettingsMockResponse } from '../../mocks';
import { FormFactorType } from '../../types/initialDeviceOptions';
import { getCachedItemFromCache } from '../cache';
import { getActualSiteSettings } from '.';

global.ACTUAL_SITE_SETTINGS =
  global.ACTUAL_SITE_SETTINGS || ({} as Record<FormFactorType, SiteSettings>);

jest.mock('../cache', () => ({
  getCachedItemFromCache: jest.fn()
}));

jest.mock('../../requests/loadSiteSettings', () => ({
  loadSiteSettings: jest.fn()
}));

describe('getActualSiteSettings', () => {
  const pageType: FormFactorType = 'mobile';
  const FALLBACK_SITE_SETTINGS: SiteSettingsRaw =
    siteSettingsMockResponse as unknown as SiteSettingsRaw; // todo types

  beforeEach(() => {
    global.ACTUAL_SITE_SETTINGS = {} as Record<FormFactorType, SiteSettings>;
    jest.clearAllMocks();
  });

  it('should return cached site settings and not call getCachedItemFromCache', async () => {
    global.ACTUAL_SITE_SETTINGS[pageType] = siteSettingsMockResponse;

    const result = await getActualSiteSettings({
      pageType,
      FALLBACK_SITE_SETTINGS
    });

    expect(result).toBe(siteSettingsMockResponse);
    expect(getCachedItemFromCache).not.toHaveBeenCalled();
  });

  it('should call getCachedItemFromCache and update global.ACTUAL_SITE_SETTINGS when site settings are not cached', async () => {
    (getCachedItemFromCache as jest.Mock).mockResolvedValue({
      data: siteSettingsMockResponse
    });

    const result = await getActualSiteSettings({
      pageType,
      FALLBACK_SITE_SETTINGS
    });

    expect(getCachedItemFromCache).toHaveBeenCalledWith({
      key: `/siteSettings/${pageType}`,
      load: expect.any(Function),
      requestUrl: `/siteSettings/${pageType}`
    });
    expect(global.ACTUAL_SITE_SETTINGS[pageType]).toBe(
      siteSettingsMockResponse
    );
    expect(result).toBe(siteSettingsMockResponse);
  });
});
