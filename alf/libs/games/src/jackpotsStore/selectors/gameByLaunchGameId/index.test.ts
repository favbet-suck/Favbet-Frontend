import { renderHook } from '@testing-library/react';
import { useInHouseJackpotsStore } from '../../store';
import { useGetGameByLaunchGameId } from '.';

describe('in-house-jackpots/selector/gameByLaunchId', () => {
  it('should return gameByLaunchId from the store', () => {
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
    const { result } = renderHook(() => useGetGameByLaunchGameId('333'));
    expect(result.current).toStrictEqual({
      gameId: '1',
      providerId: '1',
      gameName: 'game1',
      hasDemoSupport: true,
      providerName: 'playtech'
    });
  });

  it('should return empty object if games is empty', () => {
    useInHouseJackpotsStore.setState({});

    const { result } = renderHook(() => useGetGameByLaunchGameId('333'));

    expect(result.current).toStrictEqual({});
  });
});
