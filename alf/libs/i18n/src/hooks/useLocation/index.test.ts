import useLocation from './index';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: jest.fn().mockReturnValue({
    pathname: '/ru/results'
  })
}));

describe('i18n/useI18n/useLocation', () => {
  it('useLocation should return location with formatted pathname', async () => {
    const { result } = global.renderHookWithProps({
      getHook: () => useLocation()
    });

    expect(result.current.pathname).toBe('/results');
  });
});
