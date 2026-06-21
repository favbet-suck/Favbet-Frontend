import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { useWheelStore } from './store';
import { WheelState } from './types';

export const wheelActionsCreator = ({ setState }: BaseStore<WheelState>) => {
  return {
    SET_WHEEL_STATE: (payload: boolean) => {
      setState({ isModalOpened: payload });
    },
    SET_SPIN_TIME: (payload: Date | null) => {
      setState({ spinTime: payload });
    },
    SET_WINNER_SEGMENT: (payload: string) => {
      setState({ winnerId: payload });
    }
  };
};

export const wheelActions = makeActions(wheelActionsCreator, useWheelStore);
