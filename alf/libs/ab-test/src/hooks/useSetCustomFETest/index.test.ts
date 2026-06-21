import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { abTestActions } from '../../store';
import useSetCustomFETest from './index';

jest.mock('../../store', () => ({
  abTestActions: {
    ADD_FE_TEST: jest.fn()
  }
}));

jest.mock('@namespace/cms/src/storeSettings', () => ({
  useOtherSettings: jest.fn()
}));

describe('useSetCustomFETest', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call SET_AB_TEST if the required AB test is found', () => {
    const mockFETestName = 'ab-test-lobby';
    const mockFETests = [{ name: 'ab-test-lobby', variant: 'ab-test' }];
    (useOtherSettings as jest.Mock).mockReturnValue({ feTests: mockFETests });

    const { result } = renderHook(() => useSetCustomFETest(mockFETestName));

    result.current();

    expect(abTestActions.ADD_FE_TEST).toHaveBeenCalledWith(mockFETests[0]);
  });

  it('should return null if the required AB test is not found', () => {
    const mockFETestName = 'ab-test-lobby';
    const mockFETests = [{ name: 'ab-test', variant: 'ab-test-test' }];
    (useOtherSettings as jest.Mock).mockReturnValue({ feTests: mockFETests });

    const { result } = renderHook(() => useSetCustomFETest(mockFETestName));

    const resultValue = result.current();

    expect(resultValue).toBeNull();
    expect(abTestActions.ADD_FE_TEST).not.toHaveBeenCalled();
  });

  it('should not call ADD_FE_TEST if feTests is empty', () => {
    const mockAbTestName = 'ab-test-lobby';
    (useOtherSettings as jest.Mock).mockReturnValue({ feTests: [] });

    const { result } = renderHook(() => useSetCustomFETest(mockAbTestName));

    result.current();

    expect(abTestActions.ADD_FE_TEST).not.toHaveBeenCalled();
  });
});
