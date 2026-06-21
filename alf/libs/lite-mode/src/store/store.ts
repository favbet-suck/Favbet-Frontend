import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';

export type ImageCacheState = {
  objectUrl: string | null;
  fetchTried: boolean;
};

export type LiteModeStore = {
  liteMode: boolean;
  imageCache: Record<string, ImageCacheState>;
};

const initialState: LiteModeStore = {
  liteMode: false,
  imageCache: {}
};

export const useLiteModeStore = createHookStore<LiteModeStore>(
  STORE_NAMES.LITE_MODE,
  initialState,
  [
    [
      persist,
      {
        name: LOCAL_STORAGE_KEYS.LITE_MODE_STORE,
        partialize: (state: LiteModeStore) => ({
          liteMode: state.liteMode // set only liteMode in localStorage
        })
      }
    ]
  ]
);
