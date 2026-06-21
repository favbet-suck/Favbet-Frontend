export default function createValidate<
  TParams extends unknown[],
  TValue,
  TResult
>(fn: (value: TValue, ...params: TParams) => TResult) {
  return (...params: TParams) => ({
    validate: (value: TValue) => fn(value, ...params)
  });
}
