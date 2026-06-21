import { PatternFunction } from '../types/pattern';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BaseFn = (...args: any[]) => ReturnType<PatternFunction>;

export const createPattern = <F extends BaseFn = PatternFunction>(fn: F) => {
  return (...params: Parameters<PatternFunction>[]) => {
    const { value, message } = fn(...params);

    return {
      pattern: {
        value,
        message
      }
    };
  };
};
