import type { BaseStore } from '../../types';

export const makeActions = <Store, Actions>(
  actionsCreator: (store: BaseStore<Store>) => Actions,
  storeHook: BaseStore<Store>
): Actions | jest.MockedObject<Actions> => actionsCreator(storeHook);
