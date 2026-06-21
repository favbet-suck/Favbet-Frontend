import { createDynamicHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { ControlsType } from '../types';
import { actionsCreator } from './actions';

export const initialState: ControlsType = {};

export const {
  Context: GamesControlsZustandContext,
  Provider: GamesControlsZustandProvider,
  useCtxStore: useGamesControlsZustandCtxStore,
  useCtxActions: useGamesControlsZustandCtxActions
} = createDynamicHookStore({
  storeName: STORE_NAMES.GAMES_CONTROLS,
  initialState,
  actionsCreator
});
