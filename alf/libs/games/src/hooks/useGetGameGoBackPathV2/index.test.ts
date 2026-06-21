import { renderHook } from '@testing-library/react';
import { getSessionStorageValue } from '@namespace/helpers';
import { useGetGameGoBackPathV2 } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: ''
  }
}));

describe('useGetGameGoBackPathV2', () => {
  const casinoLobbyUrl = '/casino';
  const mockGetSessionStorageValue = getSessionStorageValue as jest.Mock;

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return previous path from session storage if exists', () => {
    mockGetSessionStorageValue.mockReturnValue('/previous-page');

    const { result } = renderHook(() => useGetGameGoBackPathV2(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: '/previous-page',
      hasHistory: true
    });
  });

  it('should fallback to casinoLobbyUrl if no previous path in session', () => {
    mockGetSessionStorageValue.mockReturnValue('');

    const { result } = renderHook(() => useGetGameGoBackPathV2(casinoLobbyUrl));

    expect(result.current).toEqual({
      gameGoBackPath: '/casino',
      hasHistory: false
    });
  });
});
