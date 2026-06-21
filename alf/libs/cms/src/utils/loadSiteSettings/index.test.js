jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn()
}));

jest.mock('../../api/getSiteSettings', () => ({
  getSiteSettings: jest.fn()
}));

jest.mock('../../api/getSiteSettingsPlex', () => ({
  getSiteSettingsPlex: jest.fn()
}));

jest.mock('ramda', () => ({
  isEmpty: jest.fn()
}));

describe('loadSiteSettings', () => {
  let loadSiteSettings;

  let asyncAttemptMock;
  let isEmptyMock;
  let getSiteSettingsMock;
  let getSiteSettingsPlexMock;

  const originalEnv = import.meta.env;

  beforeEach(async () => {
    jest.resetModules();

    import.meta.env = {
      ...originalEnv,
      REACT_APP_IS_CMS_DISABLED: false,
      IS_USE_PLEX_API_GENERAL: ''
    };

    const helpers = await import('@namespace/helpers');
    const ramda = await import('ramda');
    const defaultApi = await import('../../api/getSiteSettings');
    const plexApi = await import('../../api/getSiteSettingsPlex');
    const module = await import('./index');

    loadSiteSettings = module.loadSiteSettings;

    asyncAttemptMock = helpers.asyncAttempt;
    isEmptyMock = ramda.isEmpty;
    getSiteSettingsMock = defaultApi.getSiteSettings;
    getSiteSettingsPlexMock = plexApi.getSiteSettingsPlex;

    jest.clearAllMocks();
  });

  afterAll(() => {
    import.meta.env = originalEnv;
  });

  it('should return null if CMS is disabled', async () => {
    import.meta.env.REACT_APP_IS_CMS_DISABLED = true;

    const result = await loadSiteSettings({});

    expect(result).toBeNull();
  });

  it('should call getSiteSettings when plex is not enabled', async () => {
    asyncAttemptMock.mockResolvedValue([null, { test: 1 }]);
    isEmptyMock.mockReturnValue(false);

    const result = await loadSiteSettings({
      platform: 'web',
      lang: 'en'
    });

    expect(asyncAttemptMock).toHaveBeenCalledWith(getSiteSettingsMock);
    expect(result).toEqual({ test: 1 });
  });

  it('should call getSiteSettingsPlex when plex is enabled', async () => {
    jest.resetModules();

    import.meta.env = {
      ...import.meta.env,
      REACT_APP_IS_CMS_DISABLED: false,
      IS_USE_PLEX_API_GENERAL: 'siteSettings'
    };

    const helpers = await import('@namespace/helpers');
    const module = await import('./index');
    const plexApi = await import('../../api/getSiteSettingsPlex');
    const ramda = await import('ramda');

    asyncAttemptMock = helpers.asyncAttempt;
    getSiteSettingsPlexMock = plexApi.getSiteSettingsPlex;
    isEmptyMock = ramda.isEmpty;

    asyncAttemptMock.mockImplementation(async (fn) => {
      await fn();
      return [null, { plex: true }];
    });

    isEmptyMock.mockReturnValue(false);

    const result = await module.loadSiteSettings({
      platform: 'web',
      lang: 'en'
    });

    expect(getSiteSettingsPlexMock).toHaveBeenCalledWith({
      platform: 'web',
      lang: 'en'
    });

    expect(result).toEqual({ plex: true });
  });

  it('should return null if asyncAttempt returns error', async () => {
    asyncAttemptMock.mockResolvedValue([new Error('fail'), null]);

    const result = await loadSiteSettings({});

    expect(result).toBeNull();
  });

  it('should return null if settings is empty', async () => {
    asyncAttemptMock.mockResolvedValue([null, {}]);
    isEmptyMock.mockReturnValue(true);

    const result = await loadSiteSettings({});

    expect(result).toBeNull();
  });

  it('should return null if settings is undefined', async () => {
    asyncAttemptMock.mockResolvedValue([null, undefined]);

    const result = await loadSiteSettings({});

    expect(result).toBeNull();
  });
});
