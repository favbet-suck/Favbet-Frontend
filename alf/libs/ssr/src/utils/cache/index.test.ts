import Redis from 'ioredis';
import { siteSettingsMockResponse } from '../../mocks';
import {
  getCachedItemFromCache,
  getCachedItemFromCacheAsync,
  getTime
} from './index';
import * as indexModule from './index';

const siteSettingsDesktopKey = '/siteSettings/desktop';

jest.mock('../httpContext', () => ({
  getLogger: jest.fn().mockImplementation(() => ({
    error: jest.fn(),
    debug: jest.fn()
  }))
}));

describe('getCachedItemFromCache, getCachedItemFromCacheAsync', () => {
  let mockRedis: Redis;

  beforeEach(() => {
    mockRedis = {
      get: jest.fn(),
      set: jest.fn(),
      del: jest.fn()
    } as unknown as Redis;

    global.REDIS = mockRedis;
  });
  it('getCachedItemFromCache,not have cache in Redis, return null and "load" function is called', async () => {
    (mockRedis.get as jest.Mock).mockResolvedValueOnce(null);

    const mockLoad = jest.fn(() => Promise.resolve(siteSettingsMockResponse));

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).toHaveBeenCalledWith(
      siteSettingsDesktopKey,
      JSON.stringify({
        data: siteSettingsMockResponse,
        cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
      }),
      'PX',
      global.MAX_CACHE_DIFF_MILLISECONDS
    );
    expect(siteSettings).toBe(null);
  });

  it('getCachedItemFromCache, not have cache in Redis, load function throws an error and returns null', async () => {
    (mockRedis.get as jest.Mock).mockResolvedValueOnce(null);

    const mockLoad = jest.fn(() =>
      Promise.reject(new Error('Load function failed'))
    );

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });

    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).not.toHaveBeenCalled();
    expect(siteSettings).toBe(null);
  });

  it('getCachedItemFromCache,not have cache in Redis, return null, "load" function is not called because getItemFromCachedUrlsState return promise', async () => {
    const getItemFromCachedUrlsStateMock = jest
      .spyOn(indexModule, 'getItemFromCachedUrlsState')
      .mockImplementation(() => {
        return Promise.resolve('mocked value');
      });

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: null,
        cacheValidDate: null
      })
    );

    const mockLoad = jest.fn(() => Promise.resolve(siteSettingsMockResponse));

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(siteSettings).toBe(null);
    getItemFromCachedUrlsStateMock.mockRestore();
  });

  it('getCachedItemFromCache, valid cache in Redis, return data, the "load" function is not called', async () => {
    const cacheValidDate = new Date();
    cacheValidDate.setMinutes(cacheValidDate.getMinutes() + 5);

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheValidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() => Promise.resolve(siteSettingsMockResponse));

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(siteSettings).toBe(JSON.stringify(siteSettingsMockResponse));
  });

  it('getCachedItemFromCache, invalid cache in Redis, return invalid cache and "load" function is called', async () => {
    const cacheInvalidDate = new Date();
    cacheInvalidDate.setMinutes(cacheInvalidDate.getMinutes() - 5);

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheInvalidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() => Promise.resolve(siteSettingsMockResponse));

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).toHaveBeenCalledWith(
      siteSettingsDesktopKey,
      JSON.stringify({
        data: siteSettingsMockResponse,
        cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
      }),
      'PX',
      global.MAX_CACHE_DIFF_MILLISECONDS
    );
    expect(siteSettings).toBe(JSON.stringify(siteSettingsMockResponse));
  });

  it('getCachedItemFromCache, invalid cache in Redis, return invalid cache and "load" function is not called because getItemFromCachedUrlsState return promise', async () => {
    const cacheInvalidDate = new Date();
    cacheInvalidDate.setMinutes(cacheInvalidDate.getMinutes() - 5);
    const getItemFromCachedUrlsStateMock = jest
      .spyOn(indexModule, 'getItemFromCachedUrlsState')
      .mockImplementation(() => {
        return Promise.resolve('mocked value');
      });

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheInvalidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() => Promise.resolve(siteSettingsMockResponse));

    const { data: siteSettings } = await getCachedItemFromCache({
      key: siteSettingsDesktopKey,
      load: mockLoad,
      requestUrl: siteSettingsDesktopKey
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(siteSettings).toBe(JSON.stringify(siteSettingsMockResponse));
    getItemFromCachedUrlsStateMock.mockRestore();
  });

  it('getCachedItemFromCacheAsync,not have cache in Redis, wait response from "load" function, set to Redis and return response', async () => {
    (mockRedis.get as jest.Mock).mockResolvedValueOnce(null);

    const mockLoad = jest.fn(() =>
      Promise.resolve(JSON.stringify(siteSettingsMockResponse))
    );

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).toHaveBeenCalledWith(
      siteSettingsDesktopKey,
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
      }),
      'PX',
      global.MAX_CACHE_DIFF_MILLISECONDS
    );
    expect(data?.data).toBe(JSON.stringify(siteSettingsMockResponse));
  });

  it('getCachedItemFromCacheAsync, not have cache in Redis, "load" function throws an error and returns null', async () => {
    (mockRedis.get as jest.Mock).mockResolvedValueOnce(null);

    const mockLoad = jest.fn(() =>
      Promise.reject(new Error('Load function failed'))
    );

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });

    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).toHaveBeenCalledWith(
      siteSettingsDesktopKey,
      JSON.stringify({
        data: null,
        cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
      }),
      'PX',
      global.MAX_CACHE_DIFF_MILLISECONDS
    );
    expect(data).toBe(null);
  });

  it('getCachedItemFromCacheAsync, cache in Redis === null return null, "load" function is not called ', async () => {
    const cacheValidDate = new Date();
    cacheValidDate.setMinutes(cacheValidDate.getMinutes() + 5);
    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: null,
        cacheValidDate: cacheValidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() =>
      Promise.resolve(JSON.stringify(siteSettingsMockResponse))
    );

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });

    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(mockRedis.set).not.toHaveBeenCalled();
    expect(data?.data).toBe(null);
  });

  it('getCachedItemFromCacheAsync,not have cache in Redis, wait response from Redis and return response, "load" function is not called because getItemFromCachedUrlsState return promise', async () => {
    const cacheValidDate = new Date();
    cacheValidDate.setMinutes(cacheValidDate.getMinutes() + 5);

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheValidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() =>
      Promise.resolve(JSON.stringify(siteSettingsMockResponse))
    );

    const getItemFromCachedUrlsStateMock = jest
      .spyOn(indexModule, 'getItemFromCachedUrlsState')
      .mockImplementation(() => {
        return Promise.resolve('mocked value');
      });

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(data?.data).toBe(JSON.stringify(siteSettingsMockResponse));
    getItemFromCachedUrlsStateMock.mockRestore();
  });

  it('getCachedItemFromCacheAsync,valid cache in Redis, return data, the "load" function is not called', async () => {
    const cacheValidDate = new Date();
    cacheValidDate.setMinutes(cacheValidDate.getMinutes() + 5);

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheValidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() =>
      Promise.resolve(JSON.stringify(siteSettingsMockResponse))
    );

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).not.toHaveBeenCalled();
    expect(data?.data).toBe(JSON.stringify(siteSettingsMockResponse));
  });

  it('getCachedItemFromCacheAsync,invalid cache in Redis, wait response from "load" function, set to Redis and return response', async () => {
    const cacheValidDate = new Date();
    cacheValidDate.setMinutes(cacheValidDate.getMinutes() - 5);

    (mockRedis.get as jest.Mock).mockResolvedValueOnce(
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: cacheValidDate.getTime()
      })
    );

    const mockLoad = jest.fn(() =>
      Promise.resolve(JSON.stringify(siteSettingsMockResponse))
    );

    const data = await getCachedItemFromCacheAsync({
      key: siteSettingsDesktopKey,
      load: mockLoad
    });
    expect(mockRedis.get).toHaveBeenCalledWith(siteSettingsDesktopKey);
    expect(mockLoad).toHaveBeenCalled();
    expect(mockRedis.set).toHaveBeenCalledWith(
      siteSettingsDesktopKey,
      JSON.stringify({
        data: JSON.stringify(siteSettingsMockResponse),
        cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
      }),
      'PX',
      global.MAX_CACHE_DIFF_MILLISECONDS
    );
    expect(data?.data).toBe(JSON.stringify(siteSettingsMockResponse));
  });
});
