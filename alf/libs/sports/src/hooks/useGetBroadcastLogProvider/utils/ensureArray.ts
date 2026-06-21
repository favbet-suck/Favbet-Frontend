export const ensureArray = <T>(value: T): T extends unknown[] ? T : T[] =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (Array.isArray(value) ? value : [value]) as any;
