import { act } from 'react-dom/test-utils';
import { getLocalStorageValue } from '@namespace/helpers';
import { getABTest } from '../../api/getABTest';
import { abTestActions } from '../../store';
import { useFetchABTests } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: { AB_TEST_DEVICE_ID: 'AB_TEST_DEVICE_ID' }
}));
jest.mock('../../api/getABTest', () => ({
  getABTest: jest.fn()
}));
jest.mock('../../store', () => ({
  abTestActions: {
    SET_AB_TEST: jest.fn()
  }
}));

describe('useFetchABTests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockDeviceId = '550e8400-e29b-41d4-a716-446655440000';

  it('should fetch AB tests and call SET_AB_TEST with the result', async () => {
    const mockActiveTests = [{ name: 'test', group: 'A' }];
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    (getABTest as jest.Mock).mockResolvedValue(mockActiveTests);

    const fetchABTest = useFetchABTests();

    await act(async () => {
      await fetchABTest();
    });

    expect(getLocalStorageValue).toHaveBeenCalledWith('AB_TEST_DEVICE_ID', '');
    expect(getABTest).toHaveBeenCalledWith(mockDeviceId);
    expect(abTestActions.SET_AB_TEST).toHaveBeenCalledWith(mockActiveTests);
  });

  it('should call getABTest with empty string if deviceId is not found', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue('');
    (getABTest as jest.Mock).mockResolvedValue([]);

    const fetchABTest = useFetchABTests();

    await act(async () => {
      await fetchABTest();
    });

    expect(getLocalStorageValue).toHaveBeenCalledWith('AB_TEST_DEVICE_ID', '');
    expect(getABTest).toHaveBeenCalledWith('');
    expect(abTestActions.SET_AB_TEST).toHaveBeenCalledWith([]);
  });

  it('should propagate error if getABTest throws', async () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockDeviceId);
    const mockError = new Error('Network error');
    (getABTest as jest.Mock).mockRejectedValue(mockError);

    const fetchABTest = useFetchABTests();

    await expect(fetchABTest()).rejects.toThrow('Network error');
    expect(getABTest).toHaveBeenCalledWith(mockDeviceId);
    expect(abTestActions.SET_AB_TEST).not.toHaveBeenCalled();
  });
});
