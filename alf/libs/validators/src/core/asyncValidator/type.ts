export type PredicateArg = { error?: string };
export type AsyncValidatorArgMessageFnArg = { errorCode: string };

type Predicate = (arg: PredicateArg) => boolean;

export type AsyncValidatorArgFn<T = unknown, P extends unknown[] = []> = (
  value: T,
  ...params: P
) => Promise<unknown> | ((value: string | number) => void);

type AsyncValidatorArgMessageFn = (
  arg: AsyncValidatorArgMessageFnArg
) => string;

export type AsyncValidatorArgMessage = string | AsyncValidatorArgMessageFn;
export type AsyncValidatorFunction = (
  value: unknown,
  fn: AsyncValidatorArgFn,
  predicate: Predicate,
  message: AsyncValidatorArgMessage
) => unknown;
