import { createContext, ReactNode, useContext, useMemo } from 'react';
import { uniqueId } from 'lodash-es';
import type { StoreName } from '../../constants';
import type { BaseStore, SmartSelectorsHook } from '../../types';
import { createHookStore } from '../createHookStore';
import { MiddlewaresList } from '../middleware';

interface CreateDynamicHookStoreProps<State, Actions> {
  storeName: StoreName;
  initialState: State;
  actionsCreator: (useStore: BaseStore<State>) => Actions;
  middlewares?: MiddlewaresList;
}

const createDefaultUseStore = (storeName: StoreName) => () => {
  if (process.env.NODE_ENV === 'development') {
    throw new Error(
      `Access dynamic store "${storeName}" context without Provider`
    );
  }
};

export function createDynamicHookStore<State, Actions>({
  storeName,
  initialState,
  actionsCreator,
  middlewares
}: CreateDynamicHookStoreProps<State, Actions>) {
  const Context = createContext<{
    useStore: BaseStore<State>;
    actions: Actions;
  }>({
    // fake store to please TypeScript
    useStore: createDefaultUseStore(storeName) as BaseStore<State>,
    actions: {} as Actions
  });

  const Provider = ({ children }: { children: ReactNode }) => {
    const store = useMemo(() => {
      // todo SSR: make this name accessible for SSR
      const uniqueStoreName = uniqueId(storeName) as StoreName; // uniqueId returns string, not more strict type
      const useBoundStore = createHookStore<State>(
        uniqueStoreName,
        initialState,
        middlewares
      );
      const boundActions = actionsCreator(useBoundStore);

      return { actions: boundActions, useStore: useBoundStore };
    }, []);

    return <Context.Provider value={store}>{children}</Context.Provider>;
  };

  const useCtxStore = ((
    ...args: Parameters<ReturnType<typeof createHookStore<State>>>
  ) => {
    const context = useContext(Context);
    return context.useStore(...args);
  }) as SmartSelectorsHook<State>;

  const useCtxActions = () => useContext(Context).actions;

  return {
    Context,
    Provider,
    useCtxStore,
    useCtxActions
  };
}
