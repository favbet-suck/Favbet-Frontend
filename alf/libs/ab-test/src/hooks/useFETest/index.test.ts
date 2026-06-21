import { renderHook } from '@testing-library/react';
import { useABTestStore } from '../../store';
import useFETest from './index';

jest.mock('../../store', () => ({
  useABTestStore: jest.fn()
}));

describe('useFETest', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return the AB test value from the store', () => {
    const mockTestName = 'ab-test-lobby';
    const mockFETests = {
      'ab-test-lobby': 'variant-a'
    };

    (
      useABTestStore as jest.MockedFunction<typeof useABTestStore>
    ).mockReturnValue({
      feTests: mockFETests
    });

    const { result } = renderHook(() => useFETest(mockTestName));

    expect(result.current).toEqual(mockFETests[mockTestName]);
  });

  it('should return undefined if the AB test does not exist', () => {
    const mockTestName = 'ab-test-deposit';
    const mockFETests = {
      'ab-test-lobby': 'variant-a'
    };

    (
      useABTestStore as jest.MockedFunction<typeof useABTestStore>
    ).mockReturnValue({
      feTests: mockFETests
    });

    const { result } = renderHook(() => useFETest(mockTestName));

    expect(result.current).toBeUndefined();
  });
});
