import 'ramda'; // this import is required to AUGMENT library types, not to overwrite completely. It does not affect tree shaking.

declare module 'ramda' {
  /**
   * this signature allows point-free syntax when we know object type initially
   */
  function pickAll<T, K extends keyof T>(
    names: readonly K[]
  ): (obj: T) => Pick<T, K>;

  /**
   * this signature allows point-free syntax when we know object type initially
   * example using in stores
   * prop<Store, 'fieldName'>('fieldName')
   * */
  function prop<T, K extends keyof T>(key: K): (obj: T) => T[K];

  /**
   * this signature allows point-free syntax when we know object type initially
   * example using in stores
   * propOr<Store, 'fieldName'>('def-value', 'fieldName')
   * */
  function propOr<T, K extends keyof T>(
    defaultValue: T[K],
    key: K
  ): (obj: T) => T[K];

  /**
   * Adds missing types for object partitioning
   */
  function partition<T, K extends PropertyKey>(
    pred: (item: T) => boolean,
    dict: Record<K, T>
  ): [Record<K, T>, Record<K, T>];
}
