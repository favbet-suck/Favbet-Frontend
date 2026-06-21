import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { useFETestsSettings } from './index';

jest.mock('@namespace/cms/src/storeSettings');

describe('useFETestsSettings', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return feTests from otherSettings', () => {
    const mockAbTests = { testA: 'variant1' };
    (useOtherSettings as jest.Mock).mockReturnValue({
      feTests: mockAbTests
    });

    const { result } = renderHook(() => useFETestsSettings());
    expect(result.current).toEqual(mockAbTests);
  });

  it('should return null if abTests is not present', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useFETestsSettings());
    expect(result.current).toBeNull();
  });
});
