import { renderHook } from '@testing-library/react';
import { NormalizedJackpotsType } from '../../../types';
import { useInHouseJackpotsStore } from '../../store';
import { useGetInHouseJackpotWinnersGamesLaunchIds } from '.';

describe('in-house-jackpots/selector/winnersGamesLaunchIds', () => {
  it('should return winnersGamesLaunchIds from the store', () => {
    useInHouseJackpotsStore.setState({
      jackpots: {
        major: {
          activationAmount: 25,
          convertedAmount: 400,
          convertedCurrency: 'UAH',
          lastWinner: { gameId: 'game1' },
          maxWinner: { gameId: 'game2' }
        },
        mega: {
          activationAmount: 25,
          convertedAmount: 400,
          convertedCurrency: 'UAH',
          lastWinner: { gameId: 'game3' },
          maxWinner: { gameId: 'game4' }
        },
        mini: {
          activationAmount: 25,
          convertedAmount: 400,
          convertedCurrency: 'UAH',
          lastWinner: { gameId: 'game5' },
          maxWinner: { gameId: 'game6' }
        },
        minor: {
          activationAmount: 25,
          convertedAmount: 400,
          convertedCurrency: 'UAH',
          lastWinner: { gameId: 'game7' },
          maxWinner: { gameId: 'game8' }
        }
      } as NormalizedJackpotsType
    });
    const { result } = renderHook(() =>
      useGetInHouseJackpotWinnersGamesLaunchIds()
    );
    expect(result.current).toStrictEqual([
      'game1',
      'game2',
      'game3',
      'game4',
      'game5',
      'game6',
      'game7',
      'game8'
    ]);
  });

  it('should return an empty array if no jackpots exist', () => {
    useInHouseJackpotsStore.setState({});

    const { result } = renderHook(() =>
      useGetInHouseJackpotWinnersGamesLaunchIds()
    );

    expect(result.current).toStrictEqual([]);
  });
});
