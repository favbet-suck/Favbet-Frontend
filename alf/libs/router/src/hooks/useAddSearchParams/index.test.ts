import { renderHook } from '@testing-library/react';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '../useHistory';
import { useSearchParams } from '../useSearchParams';
import { useAddSearchParams } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('../useHistory', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  formatAsUriParameters: jest.fn().mockReturnValue('lang=en')
}));

jest.mock('../useSearchParams', () => ({
  useSearchParams: jest.fn()
}));

const useLocationMock = jest.mocked(useLocation);
const useHistoryMock = jest.mocked(useHistory);
const useSearchParamsMock = jest.mocked(useSearchParams);

describe('useAddSearchParams', () => {
  const replace = jest.fn();
  const pathname = '/sports';
  const params = { lang: 'en' };
  const baseLocation = {
    pathname,
    search: '',
    hash: '',
    state: null,
    key: 'key',
    langFromPath: 'en'
  };

  beforeEach(() => {
    useSearchParamsMock.mockReturnValue(params);
    useHistoryMock.mockReturnValue({
      replace,
      push: jest.fn(),
      goBack: jest.fn()
    });
    useLocationMock.mockReturnValue(baseLocation);
  });

  it('Should add search params to URL', () => {
    const newParam = { lang: 'en' };
    const newPath = '/sports';
    const expectedSearch = 'lang=en';
    const { result } = renderHook(() => useAddSearchParams());

    const expectedPath = `${newPath}?${expectedSearch}`;
    const currentPath = result.current(newParam, newPath);

    expect(currentPath).toBeUndefined();
    expect(replace).toHaveBeenCalledWith(expectedPath);
  });

  it('pushes when isShouldPush is true and includes hash', () => {
    const push = jest.fn();
    useHistoryMock.mockReturnValue({
      replace: jest.fn(),
      push,
      goBack: jest.fn()
    });
    useLocationMock.mockReturnValue({
      ...baseLocation,
      hash: 'section'
    });

    const { result } = renderHook(() => useAddSearchParams());

    result.current({ lang: 'en' }, undefined, true);

    expect(push).toHaveBeenCalledWith('/sports?lang=en#section');
  });
});
