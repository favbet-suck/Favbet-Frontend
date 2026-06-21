export type IsNullable<T> = null extends T
  ? true
  : undefined extends T
    ? true
    : false;

/**
 * For types to work pass K array `as const`
 */
export type DeepProp<T, K extends unknown[], E = never> = K extends [
  infer First,
  ...infer Rest
]
  ? IsNullable<T> extends true
    ? First extends keyof NonNullable<T>
      ? DeepProp<NonNullable<T>[First], Rest, undefined>
      : never
    : First extends keyof T
      ? DeepProp<T[First], Rest>
      : never
  : T | E;

export type ToPath<P> = P extends unknown[] ? P : [P];
