import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useSearchParams } from './index';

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

describe('useSearchParams', () => {
  it('Should return parsed search params', () => {
    const search = '?lang=en';
    useLocationMock.mockReturnValue({
      ...baseLocation,
      search
    });
    const { result } = renderHook(() => useSearchParams());

    expect(result.current).toEqual({ lang: 'en' });
  });

  it('Should return an empty object if no search params', () => {
    useLocationMock.mockReturnValue(baseLocation);
    const { result } = renderHook(() => useSearchParams());

    expect(result.current).toEqual({});
  });
});
