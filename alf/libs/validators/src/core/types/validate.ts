export type Validate = true | string;

export type ValidateFunction<T extends unknown[]> = (
  value: string,
  ...args: T
) => Validate;
