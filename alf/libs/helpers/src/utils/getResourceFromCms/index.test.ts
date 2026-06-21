import { getDeviceIdHeaderSetter } from '../../services/fingerprint';
import isomorphicFetch from '../isomorphicFetch';
import { getResourceFromCms } from './index';

jest.mock('../../services/fingerprint', () => ({
  getDeviceIdHeaderSetter: jest.fn()
}));

jest.mock('../isomorphicFetch', () => ({
  __esModule: true,
  default: jest.fn()
}));

describe('getResourceFromCms', () => {
  beforeEach(() => {
    (getDeviceIdHeaderSetter as jest.Mock).mockResolvedValue(
      (headers = {}) => ({
        ...headers,
        'x-device-id': 'device-id'
      })
    );
  });

  it('returns parsed json for successful responses', async () => {
    (isomorphicFetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      url: '/cms/page',
      status: 200,
      json: jest.fn().mockResolvedValue({ ok: true })
    });

    await expect(
      getResourceFromCms('/cms/page', {
        headers: { accept: 'application/json' }
      })
    ).resolves.toEqual({ ok: true });

    expect(isomorphicFetch).toHaveBeenCalledWith(
      '/cms/page',
      {
        headers: { accept: 'application/json', 'x-device-id': 'device-id' },
        signal: undefined
      },
      undefined
    );
  });

  it('throws when the response is not ok and logs the failure', async () => {
    const logger = { error: jest.fn(), debug: jest.fn() };

    (isomorphicFetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      url: '/cms/page',
      status: 500,
      json: jest.fn()
    });

    await expect(getResourceFromCms('/cms/page', { logger })).rejects.toThrow(
      'Error: http error - status: 500, url: /cms/page'
    );
    expect(logger.error).toHaveBeenCalledWith(
      'Error loading at url: "/cms/page". Response type: GET_RESOURCE_FROM_CMS_ERROR'
    );
  });

  it('passes an abort signal when timeout is provided', async () => {
    (isomorphicFetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      url: '/cms/page',
      status: 200,
      json: jest.fn().mockResolvedValue({ ok: true })
    });

    await getResourceFromCms('/cms/page', { timeout: 100 });

    expect(isomorphicFetch).toHaveBeenCalledWith(
      '/cms/page',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
      undefined
    );
  });

  it('supports being called without options', async () => {
    (isomorphicFetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      url: '/cms/page',
      status: 200,
      json: jest.fn().mockResolvedValue({ ok: true })
    });

    await expect(getResourceFromCms('/cms/page')).resolves.toEqual({
      ok: true
    });
  });

  it('rethrows fetch failures even when logger is omitted', async () => {
    (isomorphicFetch as jest.Mock).mockRejectedValueOnce(new Error('network'));

    await expect(getResourceFromCms('/cms/page')).rejects.toThrow(
      'Error: network'
    );
  });
});
