import { renderHook } from '@testing-library/react';
import { useGetFormattedAmount } from './index';

const mockUseGetNumberOfDecimalPlaces = jest.fn();

jest.mock('../useGetNumberOfDecimalPlaces', () => ({
  useGetNumberOfDecimalPlaces: () => mockUseGetNumberOfDecimalPlaces()
}));

describe('useGetFormattedAmount', () => {
  it('formats with configured decimal places', () => {
    mockUseGetNumberOfDecimalPlaces.mockReturnValue(3);

    const { result } = renderHook(() => useGetFormattedAmount());

    expect(result.current(1.2)).toBe('1.200');
  });
});
