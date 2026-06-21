import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { usePaymentCarouselNavigationLinks } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('usePaymentCarouselNavigationLinks', () => {
  it('should return paymentCarouselNavigationLinks from payments object in useOtherSettings', () => {
    const mockLinks = { key1: 'value1', key2: 'value2' };
    useOtherSettings.mockReturnValue({
      payments: {
        paymentCarouselNavigationLinks: mockLinks
      }
    });

    const { result } = renderHook(() => usePaymentCarouselNavigationLinks());

    expect(result.current).toEqual(mockLinks);
  });

  it('should return an empty object when payments is not provided', () => {
    useOtherSettings.mockReturnValue({});

    const expected: string[] = [];

    const { result } = renderHook(() => usePaymentCarouselNavigationLinks());

    expect(result.current).toEqual(expected);
  });

  it('should return an empty object when paymentCarouselNavigationLinks is not provided in payments', () => {
    useOtherSettings.mockReturnValue({
      payments: {}
    });

    const expected: string[] = [];

    const { result } = renderHook(() => usePaymentCarouselNavigationLinks());

    expect(result.current).toEqual(expected);
  });
});
