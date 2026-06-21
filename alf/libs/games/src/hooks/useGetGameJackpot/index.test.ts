import { renderHook } from '@testing-library/react';
import { useJackpot } from '../../store';
import { useGetGameJackpot } from './index';

jest.mock('../../store', () => ({
  useJackpot: jest.fn()
}));

describe('useGetGameJackpot', () => {
  afterEach(() => {
    (useJackpot as jest.Mock).mockReset();
  });

  it('should return null when providerServiceId or jackpot is missing', () => {
    (useJackpot as jest.Mock).mockReturnValueOnce(null);

    const { result } = renderHook(() => useGetGameJackpot('27_EQ'));

    expect(result.current).toBeNull();
  });

  it('should return the max currentWinAmount when jackpots exist', () => {
    const jackpotData = {
      levels: [
        {
          currentWin: 95923.87
        },
        {
          currentWin: 12351.93
        },
        {
          currentWin: 444.08
        },
        {
          currentWin: 35.16
        }
      ]
    };
    (useJackpot as jest.Mock).mockReturnValueOnce(jackpotData);

    const { result } = renderHook(() => useGetGameJackpot('27_EQ'));

    expect(result.current).toBe(95923.87);
  });
});
