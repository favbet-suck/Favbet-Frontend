import {
  COEF_TYPE_DECIMAL,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';

export const initialState = {
  coefType: getLocalStorageValue(
    LOCAL_STORAGE_KEYS.COEF_TYPE,
    COEF_TYPE_DECIMAL
  )
};

export const useCoefTypeStore = createHookStore(
  STORE_NAMES.COEF_TYPE,
  initialState
);
