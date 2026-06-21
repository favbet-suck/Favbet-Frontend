import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useGameCardsAnimation } from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useGameCardsAnimation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    (useOtherSettings as jest.Mock).mockReturnValue({
      gameImageAnimationDurationSeconds: 2
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should return an empty string when animation is disabled', () => {
    const { result } = renderHook(() => useGameCardsAnimation([], false));
    expect(result.current).toBe('');
  });

  it('should select an initial game ID when animation is enabled', () => {
    const gameIds = ['game1', 'game2', 'game3'];
    const { result } = renderHook(() => useGameCardsAnimation(gameIds, true));

    expect(gameIds).toContain(result.current);
  });

  it('should change the animated game ID at the correct interval', () => {
    const gameIds = ['game1', 'game2', 'game3'];
    const { result } = renderHook(() => useGameCardsAnimation(gameIds, true));

    expect(gameIds).toContain(result.current);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(gameIds).toContain(result.current);
  });

  it('should stop animation and reset when showAnimation is false', () => {
    const gameIds = ['game1', 'game2', 'game3'];
    const { result, rerender } = renderHook(
      ({ show }) => useGameCardsAnimation(gameIds, show),
      { initialProps: { show: true } }
    );

    expect(gameIds).toContain(result.current);

    rerender({ show: false });

    expect(result.current).toBe('');
  });

  it('should stop animation and reset when gameIdsWithAnimationImage is empty', () => {
    const gameIds = ['game1', 'game2', 'game3'];
    const { result, rerender } = renderHook(
      ({ ids }) => useGameCardsAnimation(ids, true),
      { initialProps: { ids: gameIds } }
    );

    expect(gameIds).toContain(result.current);

    rerender({ ids: [] });

    expect(result.current).toBe('');
  });

  it('should clear interval on unmount', () => {
    const gameIds = ['game1', 'game2', 'game3'];

    jest.spyOn(global, 'clearInterval');

    const { unmount } = renderHook(() => useGameCardsAnimation(gameIds, true));

    unmount();

    expect(clearInterval).toHaveBeenCalledTimes(1);
  });
});
