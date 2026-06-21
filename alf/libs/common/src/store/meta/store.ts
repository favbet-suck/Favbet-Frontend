import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';

export type MetaDataState = {
  replacers: (string | number | undefined)[];
};

const initialState: MetaDataState = {
  replacers: []
};

export const useMetaDataStore = createHookStore<MetaDataState>(
  STORE_NAMES.META_DATA,
  initialState
);
