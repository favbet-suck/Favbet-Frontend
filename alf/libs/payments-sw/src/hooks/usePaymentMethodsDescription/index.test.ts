import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { usePaymentMethodsDescription } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('usePSDescriptions', () => {
  it('should return paymentMethodsDescription from useOtherSettings', () => {
    const mockDescription = { key1: 'value1', key2: 'value2' };
    useOtherSettings.mockReturnValue({
      paymentMethodsDescription: mockDescription
    });

    const { result } = renderHook(() => usePaymentMethodsDescription());

    expect(result.current).toEqual(mockDescription);
  });

  it('should return an empty object when paymentMethodsDescription is not provided', () => {
    useOtherSettings.mockReturnValue({});

    const expected = {};

    const { result } = renderHook(() => usePaymentMethodsDescription());

    expect(result.current).toEqual(expected);
  });
});
