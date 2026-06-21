import type { BaseStore } from '../../../types';

const { makeActions: makeActionsActual } = jest.requireActual('../index');

export const makeActions = <
  Store,
  Actions extends Record<PropertyKey, unknown>
>(
  actionsCreator: (store: BaseStore<Store>) => Actions,
  storeHook: BaseStore<Store>
): Actions | jest.MockedObject<Actions> => {
  const actionsActual = makeActionsActual(actionsCreator, storeHook);

  const mockedActions = {} as Actions;

  const actionsProxy = new Proxy(mockedActions, {
    get: (target, prop) => {
      if (!(prop in target)) {
        // If the property is not yet a mock function, create one
        // @ts-expect-error mock for testing
        // eslint-disable-next-line no-param-reassign
        target[prop] = jest.fn(actionsActual[prop]);
      }

      return target[prop];
    }
  });

  return actionsProxy as jest.MockedObject<Actions>;
};
