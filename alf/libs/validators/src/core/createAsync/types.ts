export type AsyncValidatorArgFn<T> = (
  arg: T
) => Promise<unknown> | ((arg: string) => void);

export type CreateAsyncOptions = {
  errorParser?: (errorCode: string) => string;
};

export type CreateAsyncReturn<T extends unknown[] = []> = (...args: T) => {
  validate: (...args: unknown[]) => void;
};
