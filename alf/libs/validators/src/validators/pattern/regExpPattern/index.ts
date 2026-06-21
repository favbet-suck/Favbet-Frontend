import { PatternFunction } from './type';

export const regExpPattern: PatternFunction = (regExp, message = '') => ({
  value: regExp,
  message
});
