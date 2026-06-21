import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { normalizeReferenceData } from './normalizers/normalizeReferenceData';
import type { ReferenceState } from './types/types';
import { initialReferenceState, useReferenceStore } from './store';

export const createReferenceActions = (store: BaseStore<ReferenceState>) => {
  const { setState: set, getState: get } = store;

  return {
    setReference(data: Partial<ReferenceState>) {
      const normalized = normalizeReferenceData(data);

      set((state) => ({ ...state, ...normalized }));
    },

    resetReference() {
      set(initialReferenceState);
    },

    getReference() {
      return get();
    }
  };
};

export const referenceActions = makeActions(
  createReferenceActions,
  useReferenceStore
);
