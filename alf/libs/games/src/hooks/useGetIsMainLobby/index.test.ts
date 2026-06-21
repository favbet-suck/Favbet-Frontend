import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { useGetIsMainLobby } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

describe('useGetIsMainLobby', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useGeneralRoutes as jest.Mock).mockReturnValue({ lobby: '/lobby' });
  });

  it('return true when path matches', () => {
    (useMatchPath as jest.Mock).mockReturnValue({
      path: '/lobby',
      matched: true
    });

    const { result } = renderHook(() => useGetIsMainLobby());

    expect(result.current).toBe(true);
    expect(useMatchPath).toHaveBeenCalledWith(['/lobby'], {
      isReturnFullMatch: true
    });
  });

  it('return false when path does not match', () => {
    (useMatchPath as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() => useGetIsMainLobby());

    expect(result.current).toBe(false);
    expect(useMatchPath).toHaveBeenCalledWith(['/lobby'], {
      isReturnFullMatch: true
    });
  });
});
