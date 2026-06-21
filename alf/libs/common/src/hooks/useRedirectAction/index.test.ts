import { renderHook, waitFor } from '@testing-library/react';
import { REDIRECT_ACTIONS } from '../../constants';
import { useRedirectAction } from './index';

const mockReplace = jest.fn();
const mockGetSessionStorageValue = jest.fn();
const mockRemoveSessionStorageItem = jest.fn();
const mockSetSessionStorageValue = jest.fn();
const mockUseLocation = jest.fn();

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: (...args: string[]) =>
    mockGetSessionStorageValue(...args),
  removeSessionStorageItem: (...args: string[]) =>
    mockRemoveSessionStorageItem(...args),
  setSessionStorageValue: (...args: string[]) =>
    mockSetSessionStorageValue(...args),
  SESSION_STORAGE_KEYS: {
    FROM_DEPOSIT: '/deposit',
    REDIRECT_URL: '/sports'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: () => mockUseLocation()
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: mockReplace })
}));

describe('useRedirectAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({
      search: '?action=/casino',
      pathname: '/login'
    });
  });

  it('applies redirect when action is APPLY', async () => {
    mockGetSessionStorageValue.mockImplementation((key: string) => {
      if (key === '/deposit') {
        return '1';
      }
      if (key === '/sports') {
        return '/sports/sport';
      }
      return '';
    });

    renderHook(() => useRedirectAction(REDIRECT_ACTIONS.APPLY));

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/sports/sport');
    });

    expect(mockRemoveSessionStorageItem).toHaveBeenCalledWith('/deposit');
    expect(mockRemoveSessionStorageItem).toHaveBeenCalledWith('/sports');
  });

  it('sets redirect when action is SET', async () => {
    renderHook(() => useRedirectAction(REDIRECT_ACTIONS.SET));

    await waitFor(() => {
      expect(mockSetSessionStorageValue).toHaveBeenCalledWith(
        '/sports',
        '/casino'
      );
    });

    expect(mockReplace).toHaveBeenCalledWith('/login?action=/casino');
  });
});
