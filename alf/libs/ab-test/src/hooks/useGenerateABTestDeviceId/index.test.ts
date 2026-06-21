import { renderHook } from '@testing-library/react';
import { v4 as uuid } from 'uuid';
import { getLocalStorageValue, setLocalStorageValue } from '@namespace/helpers';
import useGenerateABTestDeviceId from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  setLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    AB_TEST_DEVICE_ID: 'abDeviceId'
  }
}));

jest.mock('uuid', () => ({
  v4: jest.fn()
}));

describe('useGenerateABTestDeviceId', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should generate ABtest device ID', () => {
    const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';
    (getLocalStorageValue as jest.Mock).mockReturnValue(null);
    (uuid as jest.Mock).mockReturnValue(mockDeviceId);

    renderHook(() => useGenerateABTestDeviceId());

    expect(getLocalStorageValue).toHaveBeenCalledWith('abDeviceId');
    expect(uuid).toHaveBeenCalled();
    expect(setLocalStorageValue).toHaveBeenCalledWith(
      'abDeviceId',
      mockDeviceId
    );
  });

  it('should not generate a new device ID if one exists in localStorage', () => {
    const existingDeviceId = '550e8400-e29b-41d4-a716-446655440000';
    (getLocalStorageValue as jest.Mock).mockReturnValue(existingDeviceId);

    renderHook(() => useGenerateABTestDeviceId());

    expect(getLocalStorageValue).toHaveBeenCalledWith('abDeviceId');
    expect(uuid).not.toHaveBeenCalled();
    expect(setLocalStorageValue).not.toHaveBeenCalled();
  });
});
