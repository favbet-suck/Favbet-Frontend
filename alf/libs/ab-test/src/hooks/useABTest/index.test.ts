import { renderHook } from '@testing-library/react';
import { useABTestStore } from '../../store';
import useABTest from './index';

jest.mock('../../store', () => ({
  useABTestStore: jest.fn()
}));

describe('useABTest', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return the AB test object if it exists in the store', () => {
    const mockTestName = 'ab_group_4';
    const mockABTests = [{ name: 'ab_group_4', group: 'ab-test-open-lobby' }];

    (
      useABTestStore as jest.MockedFunction<typeof useABTestStore>
    ).mockReturnValue({
      abTests: mockABTests
    });

    const { result } = renderHook(() => useABTest(mockTestName));

    expect(result.current).toEqual({
      name: 'ab_group_4',
      group: 'ab-test-open-lobby'
    });
  });

  it('should return undefined if the AB test does not exist', () => {
    const mockTestName = 'abtest-9999';
    const mockABTests = [{ name: 'ab_group_4', group: 'ab-test-open-lobby' }];

    (
      useABTestStore as jest.MockedFunction<typeof useABTestStore>
    ).mockReturnValue({
      abTests: mockABTests
    });

    const { result } = renderHook(() => useABTest(mockTestName));

    expect(result.current).toBeUndefined();
  });

  it('should return undefined if abTests is undefined', () => {
    (
      useABTestStore as jest.MockedFunction<typeof useABTestStore>
    ).mockReturnValue({
      abTests: undefined
    });

    const { result } = renderHook(() => useABTest('abtest-123'));

    expect(result.current).toBeUndefined();
  });
});
