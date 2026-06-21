import { useLocation } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import {
  DATE_FORMATS_TYPES,
  LANG_CURRENCY_SIGNS
} from '@namespace/i18n/src/constants';
import { currencyFormatters } from '@namespace/i18n/src/utils/currencyFormatters';
import { formatters } from '@namespace/i18n/src/utils/formatters';
import { useActiveRoute } from './index';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

const mockUseLocation = jest.mocked(useLocation);
const mockUseI18n = jest.mocked(useI18n);
const createI18nMock = (language: string): ReturnType<typeof useI18n> => {
  const t = jest.fn((key: string) => key);
  const f = formatters('UTC', DATE_FORMATS_TYPES, t);
  const c = currencyFormatters(language, LANG_CURRENCY_SIGNS);
  return {
    t,
    f,
    c,
    language,
    timezone: 'UTC'
  };
};

describe('useActiveRoute', () => {
  it('should return true when the pathname matches the pattern with language prefix', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/en/dashboard',
      state: {},
      key: '12',
      hash: '1425',
      search: ''
    });
    mockUseI18n.mockReturnValue(createI18nMock('/en'));

    const { result } = renderHook(() => useActiveRoute());

    expect(result.current.isMatchingRoute('/dashboard')).toBe(true);
  });

  it('should return false when the pathname does not match the pattern', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/en/profile',
      state: {},
      key: '12',
      hash: '1425',
      search: ''
    });
    mockUseI18n.mockReturnValue(createI18nMock('/en'));

    const { result } = renderHook(() => useActiveRoute());

    expect(result.current.isMatchingRoute('/dashboard')).toBe(false);
  });

  it('should include the current language prefix when matching', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/fr/settings',
      state: {},
      key: '12',
      hash: '1425',
      search: ''
    });
    mockUseI18n.mockReturnValue(createI18nMock('/fr'));

    const { result } = renderHook(() => useActiveRoute());

    expect(result.current.isMatchingRoute('/settings')).toBe(true);
  });

  it('should handle empty language prefix', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/settings',
      state: {},
      key: '12',
      hash: '1425',
      search: ''
    });
    mockUseI18n.mockReturnValue(createI18nMock(''));

    const { result } = renderHook(() => useActiveRoute());

    expect(result.current.isMatchingRoute('/settings')).toBe(true);
  });
});
