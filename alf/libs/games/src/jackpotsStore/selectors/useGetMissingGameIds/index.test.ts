import { renderHook } from '@testing-library/react';
import { useInHouseJackpotsStore } from '../../store';
import { useGetMissingGameIds } from '.';

describe('in-house-jackpots/selector/useGetMissingGameIds', () => {
  it('should return only the game IDs that are missing from the games state', () => {
    useInHouseJackpotsStore.setState({
      games: {
        '333': {
          gameId: '1',
          providerId: '1',
          gameName: 'game1',
          hasDemoSupport: true,
          providerName: 'playtech'
        },
        '444': {
          gameId: '2',
          providerId: '2',
          gameName: 'game2',
          hasDemoSupport: true,
          providerName: 'playtech'
        }
      }
    });

    const { result } = renderHook(() =>
      useGetMissingGameIds(['333', '444', '555'])
    );
    expect(result.current).toStrictEqual(['555']);
  });

  it('should return all launchGameIds if none are present in games', () => {
    useInHouseJackpotsStore.setState({
      games: {}
    });

    const { result } = renderHook(() => useGetMissingGameIds(['333', '444']));
    expect(result.current).toStrictEqual(['333', '444']);
  });

  it('should return an empty array if all launchGameIds are present in games', () => {
    useInHouseJackpotsStore.setState({
      games: {
        '333': {
          gameId: '1',
          providerId: '1',
          gameName: 'game1',
          hasDemoSupport: true,
          providerName: 'playtech'
        },
        '444': {
          gameId: '2',
          providerId: '2',
          gameName: 'game2',
          hasDemoSupport: true,
          providerName: 'playtech'
        }
      }
    });

    const { result } = renderHook(() => useGetMissingGameIds(['333', '444']));
    expect(result.current).toStrictEqual([]);
  });

  it('should handle an empty launchGameIds array', () => {
    useInHouseJackpotsStore.setState({
      games: {
        '333': {
          gameId: '1',
          providerId: '1',
          gameName: 'game1',
          hasDemoSupport: true,
          providerName: 'playtech'
        },
        '444': {
          gameId: '2',
          providerId: '2',
          gameName: 'game2',
          hasDemoSupport: true,
          providerName: 'playtech'
        }
      }
    });

    const { result } = renderHook(() => useGetMissingGameIds([]));
    expect(result.current).toStrictEqual([]);
  });

  it('should memoize results for the same inputs', () => {
    const { result, rerender } = renderHook(
      ({ ids }) => useGetMissingGameIds(ids),
      { initialProps: { ids: ['333', '444'] } }
    );

    const firstResult = result.current;

    rerender({ ids: ['333', '444'] });

    const secondResult = result.current;

    expect(firstResult).toBe(secondResult);
  });
});
