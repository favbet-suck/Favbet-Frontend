import { getAsyncImportWithFlag } from './index';

describe('getAsyncImportWithFlag', () => {
  it('returns an object with async: true', () => {
    const result = getAsyncImportWithFlag(() => Promise.resolve({}));
    expect(result.async).toBe(true);
  });

  it('resolves the default export if no exportKey is provided', async () => {
    const mockModule = { default: 'DefaultComponent' };
    const dynamicImport = jest.fn().mockResolvedValue(mockModule);

    const result = getAsyncImportWithFlag(dynamicImport);
    await expect(result.request()).resolves.toBe('DefaultComponent');
    expect(dynamicImport).toHaveBeenCalled();
  });

  it('resolves the named export if exportKey is provided', async () => {
    const mockModule = {
      PopularCyberSportEventsWrapper: 'PopularCyberSportEventsWrapper'
    };
    const dynamicImport = jest.fn().mockResolvedValue(mockModule);

    const result = getAsyncImportWithFlag(
      dynamicImport,
      'PopularCyberSportEventsWrapper'
    );
    await expect(result.request()).resolves.toBe(
      'PopularCyberSportEventsWrapper'
    );
    expect(dynamicImport).toHaveBeenCalled();
  });

  it('returns undefined if the export key does not exist', async () => {
    const mockModule = {
      PopularCyberSportEventsWrapper: 'PopularCyberSportEventsWrapper'
    };
    const dynamicImport = jest.fn().mockResolvedValue(mockModule);

    const result = getAsyncImportWithFlag(dynamicImport, 'TestComponent');
    await expect(result.request()).resolves.toBeUndefined();
  });
});
