import nodeFetch from 'node-fetch';
import isomorphicFetch from './index';

jest.mock('node-fetch', () => ({
  __esModule: true,
  default: jest.fn()
}));

describe('isomorphicFetch', () => {
  const originalEnv = process.env.REACT_APP_ENV;
  const originalImportMetaEnv = import.meta.env;
  const nodeFetchMock = nodeFetch as unknown as jest.Mock;

  beforeEach(() => {
    // @ts-expect-error test overrides transformed import.meta.env
    import.meta.env = {
      ...originalImportMetaEnv,
      TIMEOUT_FOR_REJECT_REQUEST: 50,
      SSR_PROXY_TARGET: 'https://ssr.example.com'
    };
  });

  afterEach(() => {
    process.env.REACT_APP_ENV = originalEnv;
    // @ts-expect-error test restores transformed import.meta.env
    import.meta.env = originalImportMetaEnv;
  });

  it('uses window.fetch in the web environment', async () => {
    process.env.REACT_APP_ENV = 'web';
    const response = new Response('{}');
    const fetchSpy = jest
      .spyOn(window, 'fetch')
      .mockResolvedValueOnce(response);

    await expect(isomorphicFetch('/sports')).resolves.toBe(response);
    expect(fetchSpy).toHaveBeenCalledWith('/sports', {});
  });

  it('uses node-fetch with the SSR proxy target outside the web environment', async () => {
    process.env.REACT_APP_ENV = 'node';
    const logger = { debug: jest.fn(), error: jest.fn() };
    const response = new Response('{}');

    nodeFetchMock.mockResolvedValueOnce(response);

    await expect(
      isomorphicFetch('/sports', { method: 'POST' }, logger)
    ).resolves.toBe(response);

    expect(logger.debug).toHaveBeenCalledWith(
      'Loading information by URL: "https://ssr.example.com/sports"'
    );
    expect(nodeFetch).toHaveBeenCalledWith(
      'https://ssr.example.com/sports',
      expect.objectContaining({ method: 'POST', signal: expect.any(Object) })
    );
  });

  it('aborts timed out node requests and logs the timeout', async () => {
    process.env.REACT_APP_ENV = 'node';
    const logger = { debug: jest.fn(), error: jest.fn() };
    // @ts-expect-error test overrides transformed import.meta.env
    import.meta.env = {
      ...import.meta.env,
      TIMEOUT_FOR_REJECT_REQUEST: 1
    };

    nodeFetchMock.mockImplementationOnce(
      (_path: string, options: RequestInit) =>
        new Promise((_resolve, reject) => {
          (options.signal as AbortSignal).addEventListener('abort', () =>
            reject(new Error('aborted'))
          );
        })
    );

    const promise = isomorphicFetch('/slow', {}, logger);

    await expect(promise).rejects.toThrow('aborted');
    expect(logger.error).toHaveBeenCalledWith(
      'Request /slow rejected, timed out in 1 ms'
    );
  });

  it('uses default options and the fallback timeout when env timeout is missing', async () => {
    process.env.REACT_APP_ENV = 'node';
    // @ts-expect-error test overrides transformed import.meta.env
    import.meta.env = {
      ...import.meta.env,
      TIMEOUT_FOR_REJECT_REQUEST: undefined
    };
    const response = new Response('{}');

    nodeFetchMock.mockResolvedValueOnce(response);

    await expect(isomorphicFetch('/plain')).resolves.toBe(response);
    expect(nodeFetch).toHaveBeenCalledWith(
      'https://ssr.example.com/plain',
      expect.objectContaining({ signal: expect.any(Object) })
    );
  });

  it('still aborts timed out node requests when no logger is provided', async () => {
    process.env.REACT_APP_ENV = 'node';
    // @ts-expect-error test overrides transformed import.meta.env
    import.meta.env = {
      ...import.meta.env,
      TIMEOUT_FOR_REJECT_REQUEST: 1
    };

    nodeFetchMock.mockImplementationOnce(
      (_path: string, options: RequestInit) =>
        new Promise((_resolve, reject) => {
          (options.signal as AbortSignal).addEventListener('abort', () =>
            reject(new Error('aborted'))
          );
        })
    );

    await expect(isomorphicFetch('/slow-without-logger')).rejects.toThrow(
      'aborted'
    );
  });
});
