import { HTTP_CONTEXT_KEYS, StoreName } from '../../constants';
import { MiddlewaresList } from '../middleware/types';
import { createBaseStore } from './createBaseStore';

// TODO: add types for all variables inside createServerStore
export function createServerStore<State>(
  storeName: StoreName,
  initialState: State,
  middlewares?: MiddlewaresList
) {
  const storeLazyInit = () => {
    // eslint-disable-next-line global-require, @typescript-eslint/no-require-imports
    const httpContext = require('express-http-context');

    let serverStores = httpContext.get(HTTP_CONTEXT_KEYS.STORES);

    if (!serverStores) {
      serverStores = {};
      httpContext.set(HTTP_CONTEXT_KEYS.STORES, serverStores);
    }

    let useBoundStore = serverStores[storeName];

    if (!useBoundStore) {
      // get prepared store state
      const preparedInitialState = httpContext.get(
        HTTP_CONTEXT_KEYS.INITIAL_STATE
      );
      const storePreparedState = preparedInitialState[storeName];
      const mergedInitialState = {
        ...initialState,
        ...storePreparedState
      };
      useBoundStore = createBaseStore(
        storeName,
        mergedInitialState,
        middlewares
      );
      serverStores[storeName] = useBoundStore;
    }

    return useBoundStore;
  };

  // create new store instance for each request and store it in request context
  const useServerStore = (...args: []) => {
    const useBoundStore = storeLazyInit();

    return useBoundStore(...args);
  };

  // preserve static methods and wrap them with lazy init
  useServerStore.getInitialState = (...args: []) =>
    storeLazyInit().getInitialState(...args);
  useServerStore.setInitialState = (...args: []) =>
    storeLazyInit().setInitialState(...args);
  useServerStore.getState = (...args: []) => storeLazyInit().getState(...args);
  useServerStore.setState = (...args: []) => storeLazyInit().setState(...args);
  useServerStore.subscribe = (...args: []) =>
    storeLazyInit().subscribe(...args);

  return useServerStore;
}
