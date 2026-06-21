import { act, renderHook } from '@testing-library/react';
import { logAction } from '@namespace/analytics';
import { useABTestStore } from '../../store';
import useABSegments from './index';

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn()
}));

jest.mock('../../store', () => ({
  useABTestStore: jest.fn()
}));

describe('useABSegments', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockUserID = '550e8400-e29b-41d4-a716-446655440000';
  const mockAbSegments = [12412, 1214];
  (
    useABTestStore as jest.MockedFunction<typeof useABTestStore>
  ).mockReturnValue(mockAbSegments);

  it('should return the correct included variant based on prefix', () => {
    const { result } = renderHook(() =>
      useABSegments(12412, 'AB_TEST_LOG_ACTION')
    );

    expect(result.current.includedVariant).toBe(12412);
  });

  it('should return undefined if no variant matches the prefix', () => {
    const { result } = renderHook(() =>
      useABSegments(4124124124, 'AB_TEST_LOG_ACTION')
    );

    expect(result.current.includedVariant).toBeUndefined();
  });

  it('should call logAction when logAction is triggered with valid parameters', () => {
    const mockSegments = [12412, 1214, 3123];
    const mockAdditionalAttributes = { customKey: 'ab-custom-test' };
    const { result } = renderHook(() =>
      useABSegments(12412, 'AB_TEST_LOG_ACTION')
    );

    act(() => {
      result.current.logAction({
        userId: mockUserID,
        ABSegments: mockSegments,
        additionalAttributes: mockAdditionalAttributes
      });
    });

    expect(logAction).toHaveBeenCalledTimes(1);
  });

  it('should not call logAction if playerID is missing', () => {
    const mockSegments = [2113123];
    const { result } = renderHook(() =>
      useABSegments(123123, 'AB_TEST_LOG_ACTION')
    );

    act(() => {
      result.current.logAction({
        userId: undefined,
        ABSegments: mockSegments
      });
    });

    expect(logAction).not.toHaveBeenCalled();
  });

  it('should not call logAction if no matching variant is found', () => {
    const mockPlayerID = 'player123';
    const mockSegments = [512412];
    const { result } = renderHook(() =>
      useABSegments(3131, 'AB_TEST_LOG_ACTION')
    );

    act(() => {
      result.current.logAction({
        userId: mockPlayerID,
        ABSegments: mockSegments
      });
    });

    expect(logAction).not.toHaveBeenCalled();
  });

  it('should handle missing logActionType gracefully', () => {
    const { result } = renderHook(() => useABSegments(313213, undefined));

    act(() => {
      result.current.logAction({
        userId: mockUserID,
        ABSegments: mockAbSegments
      });
    });

    expect(logAction).not.toHaveBeenCalled();
  });
});
