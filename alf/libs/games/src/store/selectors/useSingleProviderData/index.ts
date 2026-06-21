import { shallow } from 'zustand/shallow';
import { useGamesStore } from '../../store';

export const useSingleProviderData = (selectedProvider: string) => {
  return useGamesStore(
    (store) => store.providers.data[selectedProvider] || {},
    shallow
  );
};
