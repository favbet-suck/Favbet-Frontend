export { AsyncValidatorArgFn } from '../core/asyncValidator/type';

export type RegExpPatternFunction = (
  regExp: RegExp,
  message: string
) => {
  value: RegExp;
  message: string;
};
