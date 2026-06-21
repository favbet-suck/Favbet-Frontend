import { renderHook } from '@testing-library/react';
import { JackpotWin } from '../../../types';
import { useInHouseJackpotsStore } from '../../store';
import { useAllJackpotsIds, useGetJackpotWin, useTotalJackpot } from '.';

describe('in-house-jackpots/selector/jackpots ', () => {
  it('should return the ids from the store', () => {
    useInHouseJackpotsStore.setState({
      ids: ['major', 'mini']
    });

    const { result } = renderHook(() => useAllJackpotsIds());

    expect(result.current).toEqual(['major', 'mini']);
  });
  it('should return an empty array if ids are missing', () => {
    useInHouseJackpotsStore.setState({});

    const { result } = renderHook(() => useAllJackpotsIds());
    expect(result.current).toEqual([]);
  });

  it('should return the totalJackpot from the store', () => {
    useInHouseJackpotsStore.setState({
      totalJackpot: {
        maxValue: 15000000,
        convertedAmount: 15,
        convertedCurrency: 'UAH'
      }
    });

    const { result } = renderHook(() => useTotalJackpot());

    expect(result.current).toEqual({
      maxValue: 15000000,
      convertedAmount: 15,
      convertedCurrency: 'UAH'
    });
  });
  it('should return initial object if totalJackpot is not set', () => {
    const { result } = renderHook(() => useTotalJackpot());
    expect(result.current).toEqual({
      convertedAmount: 0,
      convertedCurrency: '',
      maxValue: 0
    });
  });

  it('should return the jackpotWin from the store', () => {
    useInHouseJackpotsStore.setState({
      jackpotWin: {
        amount: 10000000,
        currency: 'UAH',
        id: 1,
        jackpotId: 1
      } as unknown as JackpotWin
    });

    const { result } = renderHook(() => useGetJackpotWin());

    expect(result.current).toEqual({
      amount: 10000000,
      currency: 'UAH',
      id: 1,
      jackpotId: 1
    });
  });
  it('should return null if jackpotWin is missing', () => {
    useInHouseJackpotsStore.setState({});

    const { result } = renderHook(() => useGetJackpotWin());
    expect(result.current).toBeNull();
  });
});
