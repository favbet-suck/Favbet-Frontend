describe('getIsExternalUrl', () => {
  const originalEnv = process.env.REACT_APP_ENV;

  afterEach(() => {
    process.env.REACT_APP_ENV = originalEnv;
    jest.resetModules();
  });

  it('returns false during server render', async () => {
    process.env.REACT_APP_ENV = 'node';
    const { getIsExternalUrl } = await import('./index');

    expect(getIsExternalUrl('https://test.com')).toBe(false);
  });

  it('returns false for same-origin urls in the browser', async () => {
    process.env.REACT_APP_ENV = 'web';
    const { getIsExternalUrl } = await import('./index');

    expect(getIsExternalUrl('/sports')).toBe(false);
  });

  it('returns true for external urls in the browser', async () => {
    process.env.REACT_APP_ENV = 'web';
    const { getIsExternalUrl } = await import('./index');

    expect(getIsExternalUrl('https://test.com/page')).toBe(true);
  });
});
