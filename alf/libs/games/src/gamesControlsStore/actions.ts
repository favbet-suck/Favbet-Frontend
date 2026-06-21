import type { BaseStore } from '@namespace/helpers-store';
import { ControlsType } from '../types';

export const actionsCreator = ({ setState }: BaseStore<ControlsType>) => ({
  SET_GAMES_CONTROLS_STATE: (data: ControlsType) => setState(data)
});
