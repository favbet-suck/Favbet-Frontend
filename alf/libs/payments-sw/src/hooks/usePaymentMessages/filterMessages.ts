import { Message } from '../../types/cautionMessages';
import { isMatchTime } from './isMatchTime';

interface FilterMessagesParams<T extends Message> {
  messages?: T[];
  type: 'deposit' | 'withdrawal';
  key: keyof T;
  value: string | number | null | undefined;
}

export const filterMessages = <T extends Message>({
  messages = [],
  type,
  key,
  value
}: FilterMessagesParams<T>) =>
  messages.filter((message) => {
    const isMatchType = message[type] === true;
    const isMatchKey =
      value !== undefined && String(value) === String(message[key]);

    return (
      isMatchType &&
      isMatchKey &&
      isMatchTime(message.startTime, message.endTime)
    );
  });
