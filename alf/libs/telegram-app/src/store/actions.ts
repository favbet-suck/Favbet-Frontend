import { useTelegramAppStore } from './store';
import { ActionsCreatorParams } from './types';

export const telegramAppCreator = ({ setState }: ActionsCreatorParams) => {
  return {
    SET_INIT_DATA: (payload: string) => {
      setState({ initData: payload });
    }
  };
};

export const telegramAppActions = telegramAppCreator(useTelegramAppStore);
