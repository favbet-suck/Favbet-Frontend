import { renderHook } from '@testing-library/react';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue,
  usePrevious
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useBackUp } from './index';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  usePrevious: jest.fn(),
  setSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'prev_pathname'
  }
}));

describe('useBackUp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Not call setSessionStorageValue if pathname and prevPathname are equal', () => {
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/login' });
    (usePrevious as jest.Mock).mockReturnValue('/login');

    renderHook(() => useBackUp());

    expect(setSessionStorageValue).not.toHaveBeenCalled();
  });

  it('Not call setSessionStorageValue if prevPathname is undefined', () => {
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/login' });
    (usePrevious as jest.Mock).mockReturnValue(undefined);

    renderHook(() => useBackUp());

    expect(setSessionStorageValue).not.toHaveBeenCalled();
  });

  it('Set prevPathname when pathname has changed', () => {
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/login' });
    (usePrevious as jest.Mock).mockReturnValue('/register');

    renderHook(() => useBackUp());

    expect(setSessionStorageValue).toHaveBeenCalledWith(
      SESSION_STORAGE_KEYS.PREV_PATHNAME,
      '/register'
    );
  });
});
