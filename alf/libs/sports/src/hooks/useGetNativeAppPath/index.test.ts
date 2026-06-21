import { renderHook } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms';
import { useGetNativeAppPath } from './index';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: jest.fn().mockReturnValue({
    pathname: '/ru/results'
  })
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [{ sports: ['football', 'tennis'] }, []])
}));

beforeEach(() => {
  useSettingsStore.setState({
    generalRoutes: {
      login: '/sports',
      register: '/register',
      promos: '/promos',
      games: '/casino',
      liveSportAll: '/live/all',
      casinoLive: '/live-casino',
      promotions: '/promotions',
      promotion: '/promotion',
      tournament: '/tournament'
    }
  });
});

describe('useGetNativeAppPath', () => {
  it('Should return native app path', () => {
    const { result } = renderHook(() => useGetNativeAppPath());

    expect(result.current).toEqual('');
  });
});
