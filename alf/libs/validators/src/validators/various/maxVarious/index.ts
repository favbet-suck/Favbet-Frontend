import { MaxFunction } from './type';

export const maxVarious: MaxFunction = (
  value,
  message = 'validators.maxValidator',
  params = []
) => {
  const lastParam = params.at(-1);
  const withValue = lastParam?.withValue ?? true;

  return {
    max: {
      value,
      message: withValue ? [message, value, ...params] : [message, ...params]
    }
  };
};
