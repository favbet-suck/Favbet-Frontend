import { SmarticoState } from '../types';
import { useSmarticoStore } from './store';

export const actionsCreator = ({
  setState
}: {
  setState: (data: Partial<SmarticoState>) => void;
}) => {
  return {
    SET_INBOX_MESSAGES_COUNT: (count: number) => {
      setState({ inboxMessagesCount: count });
    }
  };
};

export const smarticoActions = actionsCreator(useSmarticoStore);
