import { createContext, ReactElement, ReactNode, useReducer } from 'react';
import {
  baseReducer as combineReducers,
  useActions
} from '@namespace/helpers-store';
import { initialState, reducers, types } from './reducers';

type BurgerMenuState = {
  activeTab: string;
};

type ReducerHandlers<State> = Record<
  string,
  (state: State, payload: unknown) => State
>;

type BurgerMenuActions = {
  SET_ACTIVE_TAB: (payload: { activeTab: string }) => void;
};

type BurgerMenuContextValue = [BurgerMenuState, BurgerMenuActions];

type BurgerMenuProviderProps = {
  customReducers?: ReducerHandlers<BurgerMenuState>;
  children: ReactNode;
};

export const BurgerMenuContext = createContext<BurgerMenuContextValue>([
  { activeTab: '' },
  { SET_ACTIVE_TAB: () => null }
]);

export const BurgerMenuProvider = ({
  customReducers,
  children
}: BurgerMenuProviderProps): ReactElement => {
  const [state, dispatch] = useReducer(
    combineReducers(reducers, customReducers),
    initialState
  );

  const actions = useActions(types, dispatch, {});

  return (
    <BurgerMenuContext.Provider value={[state, actions]}>
      {children}
    </BurgerMenuContext.Provider>
  );
};
