import { renderHook } from '@testing-library/react';
import { useInHouseJackpotsStore } from '../../store';
import { useGetJackpotCurrency } from '.';

describe('in-house-jackpots/selector/jackpotCurrency', () => {
  it('should return jackpotCurrency from the store', () => {
    useInHouseJackpotsStore.setState({
      currency: 'UAH'
    });

    const { result } = renderHook(() => useGetJackpotCurrency());

    expect(result.current).toBe('UAH');
  });

  it('should return empty string if currency not set', () => {
    useInHouseJackpotsStore.setState({});

    const { result } = renderHook(() => useGetJackpotCurrency());

    expect(result.current).toBe('');
  });
});
