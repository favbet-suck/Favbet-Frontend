import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useURLParams } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

const useLocationMock = jest.mocked(useLocation);

const baseLocation = {
  pathname: '/',
  search: '',
  hash: '',
  state: null,
  key: 'key',
  langFromPath: 'en'
};

describe('useURLParams', () => {
  it('merges hash params into query params (hash wins)', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      search: '?playMode=real&category=2',
      hash: '#category=3&slots=true'
    });

    const { result } = renderHook(() => useURLParams());

    expect(result.current).toEqual({
      playMode: 'real',
      category: '3',
      slots: 'true'
    });
  });

  it('returns empty object when no params', () => {
    useLocationMock.mockReturnValue(baseLocation);

    const { result } = renderHook(() => useURLParams());

    expect(result.current).toEqual({});
  });

  it('parses hash without leading #', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      search: '?playMode=demo',
      hash: 'category=2'
    });

    const { result } = renderHook(() => useURLParams());

    expect(result.current).toEqual({
      playMode: 'demo',
      category: '2'
    });
  });
});
