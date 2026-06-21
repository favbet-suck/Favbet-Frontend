import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useCoefTypeStore } from './store';

export const actionsCreator = ({ setState }) => ({
  SET_COEF_TYPE: (coefType) => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.COEF_TYPE, coefType);

    setState({ coefType });
  }
});

export const coefTypeActions = actionsCreator(useCoefTypeStore);
