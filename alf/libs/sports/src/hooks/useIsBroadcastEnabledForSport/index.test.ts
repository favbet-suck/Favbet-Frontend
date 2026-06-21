import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useIsBroadcastEnabledForSport } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useIsBroadcastEnabledForSport', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns true when liveBroadcast is null or undefined', () => {
    useOtherSettings.mockReturnValueOnce({ liveBroadcast: null });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(true);
  });

  it('returns true when sportId is in the includeSportId array', () => {
    useOtherSettings.mockReturnValueOnce({
      liveBroadcast: {
        includeSportId: [1, 2, 3],
        excludeSportId: []
      }
    });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(true);
  });

  it('returns false when sportId is not in the includeSportId array', () => {
    useOtherSettings.mockReturnValueOnce({
      liveBroadcast: {
        includeSportId: [2, 3],
        excludeSportId: []
      }
    });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(false);
  });

  it('returns false when sportId is in the excludeSportId array', () => {
    useOtherSettings.mockReturnValueOnce({
      liveBroadcast: {
        includeSportId: null,
        excludeSportId: [1, 2, 3]
      }
    });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(false);
  });

  it('returns true when sportId is not in the excludeSportId array', () => {
    useOtherSettings.mockReturnValueOnce({
      liveBroadcast: {
        includeSportId: null,
        excludeSportId: [2, 3]
      }
    });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(true);
  });

  it('returns true when both includeSportId and excludeSportId are empty', () => {
    useOtherSettings.mockReturnValueOnce({
      liveBroadcast: {
        includeSportId: [],
        excludeSportId: []
      }
    });

    const { result } = renderHook(() => useIsBroadcastEnabledForSport(1));
    expect(result.current).toBe(true);
  });
});
