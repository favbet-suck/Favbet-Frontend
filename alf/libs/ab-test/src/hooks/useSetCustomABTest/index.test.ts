import { act } from 'react';
import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { getLocalStorageValue, setLocalStorageValue } from '@namespace/helpers';
import { getABTestWithAdd } from '../../api/getABTestWithAdd';
import { abTestActions } from '../../store';
import useSetCustomABTest from './index';

jest.mock('../../api/getABTestWithAdd', () => ({
  getABTestWithAdd: jest.fn()
}));

jest.mock('@namespace/cms/src/storeSettings', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  setLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: { AB_TEST_DEVICE_ID: 'AB_TEST_DEVICE_ID' }
}));

jest.mock('../../store', () => ({
  abTestActions: {
    SET_AB_TEST: jest.fn()
  }
}));

describe('useSetCustomSegmentABTest', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';
  const mockAbTestName = 'ab-test-lobby';
  const mockAbTest = [{ name: 'ab-test-lobby', isAddOnPageInit: false }];
  const mockAbTestData = [{ group: 'ab_lobby_option1' }];

  it('should call ADD_SEGMENTS_AB_TEST and set localStorage if data is received', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTest
    });
    (getABTestWithAdd as jest.Mock).mockResolvedValue(mockAbTestData);

    const { result } = renderHook(() => useSetCustomABTest(mockAbTestName));

    await act(async () => {
      const group = await result.current();
      expect(group).toBe('ab_lobby_option1');
      expect(abTestActions.SET_AB_TEST).toHaveBeenCalledWith(mockAbTestData);
    });
  });

  it('should return null if no deviceId is found', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(null);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTest
    });

    const { result } = renderHook(() => useSetCustomABTest(mockAbTestName));

    await act(async () => {
      const group = await result.current();
      expect(group).toBeNull();
      expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
      expect(setLocalStorageValue).not.toHaveBeenCalled();
    });
  });

  it('should return null if required AB test is not found in segments', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTest: mockAbTest
    });

    const { result } = renderHook(() => useSetCustomABTest('ab-test'));

    await act(async () => {
      const group = await result.current();
      expect(group).toBeNull();
      expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
      expect(setLocalStorageValue).not.toHaveBeenCalled();
    });
  });

  it('should not call ADD_SEGMENTS_AB_TEST if getABTestWithAdd returns empty data', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTest
    });
    (getABTestWithAdd as jest.Mock).mockResolvedValue([]);

    const { result } = renderHook(() => useSetCustomABTest(mockAbTestName));

    await act(async () => {
      const group = await result.current();
      expect(group).toBeNull();
      expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
      expect(setLocalStorageValue).not.toHaveBeenCalled();
    });
  });
});
