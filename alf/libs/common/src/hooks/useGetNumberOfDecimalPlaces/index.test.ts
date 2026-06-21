import { renderHook } from '@testing-library/react';
import { useGetNumberOfDecimalPlaces } from './index';

const mockUseSiteSettings = jest.fn();

jest.mock('@namespace/cms', () => ({
  useSiteSettings: () => mockUseSiteSettings()
}));

describe('useGetNumberOfDecimalPlaces', () => {
  it('returns default when not configured', () => {
    mockUseSiteSettings.mockReturnValue({ otherSettings: {} });

    const { result } = renderHook(() => useGetNumberOfDecimalPlaces());

    expect(result.current).toBe(2);
  });

  it('returns configured value', () => {
    mockUseSiteSettings.mockReturnValue({
      otherSettings: { numberOfDecimalPlaces: 3 }
    });

    const { result } = renderHook(() => useGetNumberOfDecimalPlaces());

    expect(result.current).toBe(3);
  });
});
