import { pick } from 'ramda';

export const storeResetFns: Set<() => void> = new Set();

const { createBaseStore: actualCreateBaseStore } =
  jest.requireActual('../createBaseStore');

export const createBaseStore = (storeName: never, initialState: never) => {
  const useTestStore = actualCreateBaseStore(storeName, initialState);

  storeResetFns.add(() => useTestStore.setState(initialState, true));

  useTestStore.get = (selector: readonly (string | number | symbol)[]) =>
    pick(selector, useTestStore.getState());

  useTestStore.setState = jest.fn(useTestStore.setState);
  useTestStore.getState = jest.fn(useTestStore.getState);

  return useTestStore;
};
