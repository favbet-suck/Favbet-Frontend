import { clearAllBodyScrollLocks } from 'body-scroll-lock';
import type { BaseStore } from '@namespace/helpers-store';
import { useFixScrollStore } from './store';
import type { FixScrollState } from './types';

export const createFixScrollActions = (store: BaseStore<FixScrollState>) => {
  const { setState: set } = store;

  return {
    ADD_LAYER(layer: string) {
      set((state) => ({
        layers: [...state.layers, layer]
      }));
    },

    REMOVE_LAYER(layer: string) {
      set((state) => {
        const newLayers = state.layers.filter((l) => l !== layer);
        if (!newLayers.length) {
          clearAllBodyScrollLocks();
        }
        return { layers: newLayers };
      });
    }
  };
};

export const useFixScrollActions = () =>
  createFixScrollActions(useFixScrollStore);
