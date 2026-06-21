import { StateCreator } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { StoreName } from '../../constants';
import { MiddlewaresList } from './types';

/*
Example:

export const useBetslipLsStore = createHookStore(
  STORE_NAMES.BETSLIP_LS,
  initialState,
  [[persist, { name: LOCAL_STORAGE_KEYS.BETSLIP_LS_STORE }]]
);

middlewares is: Array<MiddlewareDescriptor>

MiddlewareDescriptor is: [mwFunction, mwArgs]

mwFunction is: (initFn, mwArgs) => {}
where initFn is store initializer, mwArgs - arbitrary args that middleware is expecting

TODO: remove this comment when typescript types are added and docs updated with valid example
*/
// TODO extract middleware types from middlewares (those are for Mis and Mos)
export const withMiddleware = <State>(
  stateCreator: StateCreator<State>,
  storeName: StoreName,
  middlewares?: MiddlewaresList
) => {
  let appliedMiddleware = subscribeWithSelector(stateCreator);
  // TODO Dirty hack to silence the TS as we're nowhere near resolving true type for `middlewares`.
  type AppliedMiddleware = typeof appliedMiddleware;

  if (middlewares) {
    for (const [mwFn, mwArgs] of middlewares) {
      appliedMiddleware = (mwFn as (...args: unknown[]) => AppliedMiddleware)(
        appliedMiddleware,
        mwArgs
      );
    }
  }

  if (
    process.env.NODE_ENV === 'development' &&
    process.env.REACT_APP_ENV !== 'node'
  ) {
    // eslint-disable-next-line global-require, @typescript-eslint/no-require-imports
    const { devtools } = require('zustand/middleware');

    appliedMiddleware = devtools(appliedMiddleware, { name: storeName });
  }

  return appliedMiddleware as AppliedMiddleware;
};
