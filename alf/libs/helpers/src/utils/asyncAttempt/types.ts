export type MaybeAsyncFunction<Result, Arguments extends unknown[]> = (
  ...args: Arguments
) => Promise<Result> | Result;

// [TECH DEBT]: get rid of "AsyncError" export.
// [TECH DEBT]: need to skip `errorCode` as it is unnecessary limitation for core-util function
export type AsyncError = Error & { errorCode: string };
