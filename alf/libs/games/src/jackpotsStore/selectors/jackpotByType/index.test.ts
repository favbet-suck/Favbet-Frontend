import { renderHook } from '@testing-library/react';
import { NormalizedJackpotsType } from '../../../types';
import { useInHouseJackpotsStore } from '../../store';
import { useJackpotByType } from '.';

describe('in-house-jackpots/selector/jackpotByType', () => {
  it('should return jackpot by type', () => {
    useInHouseJackpotsStore.setState({
      jackpots: {
        major: {
          activationAmount: 25,
          convertedAmount: 400,
          convertedCurrency: 'UAH'
        },
        mega: {
          activationAmount: 50,
          convertedAmount: 1000,
          convertedCurrency: 'USD'
        },
        mini: {
          activationAmount: 10,
          convertedAmount: 100,
          convertedCurrency: 'EUR'
        }
      } as NormalizedJackpotsType
    });

    const { result } = renderHook(() => useJackpotByType('major'));
    expect(result.current).toStrictEqual({
      activationAmount: 25,
      convertedAmount: 400,
      convertedCurrency: 'UAH'
    });
  });
});
