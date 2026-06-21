import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { usePSDescriptions } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('usePSDescriptions', () => {
  it('should return paymentServicesDescription from useOtherSettings', () => {
    const mockDescription = { key1: 'value1', key2: 'value2' };
    useOtherSettings.mockReturnValue({
      paymentServicesDescription: mockDescription
    });

    const { result } = renderHook(() => usePSDescriptions());

    expect(result.current).toEqual(mockDescription);
  });

  it('should return an empty object when paymentServicesDescription is not provided', () => {
    useOtherSettings.mockReturnValue({});

    const expected = {};

    const { result } = renderHook(() => usePSDescriptions());

    expect(result.current).toEqual(expected);
  });
});
