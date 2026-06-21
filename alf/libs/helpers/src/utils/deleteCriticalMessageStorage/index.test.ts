import { LOCAL_STORAGE_KEYS } from '../../constants';
import { getLocalStorageValue, setLocalStorageValue } from '../storage';
import { deleteCriticalMessageStorage } from './index';

const message = 'test read critical message';

describe('deleteCriticalMessageStorage', () => {
  setLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE, message);
  it('check deleted criticalMessage from storage', () => {
    expect(getLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE)).toBe(
      message
    );
    deleteCriticalMessageStorage();
    expect(getLocalStorageValue(LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE)).toBe(
      undefined
    );
  });
});
