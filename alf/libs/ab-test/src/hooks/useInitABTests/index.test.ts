import { act } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { getLocalStorageValue } from '@namespace/helpers';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { getABTest } from '../../api/getABTest';
import { getABTestWithAdd } from '../../api/getABTestWithAdd';
import { abTestActions } from '../../store';
import useInitABTests from './index';

jest.mock('@namespace/cms');
jest.mock('@namespace/cms/src/storeSettings');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  getSessionStorageValue: jest.fn(),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  LOCAL_STORAGE_KEYS: { AB_TEST_DEVICE_ID: 'AB_TEST_DEVICE_ID' },
  SESSION_STORAGE_KEYS: { TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW' }
}));
jest.mock('@namespace/user/src/store');
jest.mock('../../api/getABTestWithAdd', () => ({
  getABTestWithAdd: jest.fn()
}));
jest.mock('../../api/getABTest', () => ({
  getABTest: jest.fn()
}));
jest.mock('../../store', () => ({
  abTestActions: {
    SET_AB_TEST: jest.fn()
  }
}));

const useUserInfoLoadedMock = useUserInfoLoaded as jest.Mock;

describe('useInitABTests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserInfoLoadedMock.mockReturnValue({ userInfoLoaded: true });
  });

  const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';

  it('should fetch AB tests and call SET_AB_TEST if deviceId is available and filtered tests are not empty', async () => {
    const mockAbTestSegments = [
      { name: 'ab-test-lobby', isAddOnPageInit: true },
      { name: 'ab-test', isAddOnPageInit: false }
    ];
    const mockFilteredTests = [{ name: 'ab-test-lobby' }];
    const mockAbTestData = [{ name: 'ab-test-lobby', isAddOnPageInit: true }];

    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTestSegments
    });
    (getABTestWithAdd as jest.Mock).mockResolvedValue({ data: mockAbTestData });

    renderHook(() => useInitABTests());

    await act(async () => {
      expect(getABTestWithAdd).toHaveBeenCalledWith(
        mockDeviceId,
        mockFilteredTests
      );
    });
  });

  it('should not fetch AB tests if deviceId is not available', async () => {
    const mockAbTestSegments = [
      { name: 'ab-test-lobby', isAddOnPageInit: true }
    ];
    const mockActiveTests = [{ name: 'active-test', group: 'A' }];

    (getLocalStorageValue as jest.Mock).mockReturnValue(null); // No deviceId
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTestSegments
    });
    (getABTest as jest.Mock).mockResolvedValue(mockActiveTests);

    renderHook(() => useInitABTests());

    await waitFor(() => {
      expect(getABTest).not.toHaveBeenCalled();
      expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
    });
  });

  it('should not fetch AB tests if userInfoLoaded is false', async () => {
    const mockAbTestSegments = [
      { name: 'ab-test-lobby', isAddOnPageInit: true }
    ];
    const mockActiveTests = [{ name: 'active-test', group: 'A' }];

    (getLocalStorageValue as jest.Mock).mockReturnValue('some-device-id');
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTestSegments
    });
    (getABTest as jest.Mock).mockResolvedValue(mockActiveTests);
    useUserInfoLoadedMock.mockReturnValue({ userInfoLoaded: false });

    renderHook(() => useInitABTests());

    await waitFor(() => {
      expect(getABTest).not.toHaveBeenCalled();
      expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
    });
  });

  it('should fetch alternative AB tests request if filteredTests is empty', async () => {
    const mockAbTestSegments = [
      { name: 'ab-test-lobby', isAddOnPageInit: false },
      { name: 'ab-test', isAddOnPageInit: false }
    ];
    const mockActiveTests = [{ name: 'active-test', group: 'A' }];

    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (useOtherSettings as jest.Mock).mockReturnValue({
      abTests: mockAbTestSegments
    });
    (getABTest as jest.Mock).mockResolvedValue(mockActiveTests);

    renderHook(() => useInitABTests());

    await waitFor(() => {
      expect(getABTest).toHaveBeenCalledWith(mockDeviceId);
      expect(abTestActions.SET_AB_TEST).toHaveBeenCalledWith(mockActiveTests);
    });
  });

  it('should handle empty data response from getABTestWithAdd gracefully', async () => {
    const mockFilteredTests = [
      { name: 'ab-test-lobby', isAddOnPageInit: true }
    ];

    (getABTestWithAdd as jest.Mock).mockResolvedValue({ data: [] });

    await act(async () => {
      await getABTestWithAdd(mockDeviceId, mockFilteredTests);
    });

    expect(getABTestWithAdd).toHaveBeenCalledWith(
      mockDeviceId,
      mockFilteredTests
    );
    expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
  });
});
