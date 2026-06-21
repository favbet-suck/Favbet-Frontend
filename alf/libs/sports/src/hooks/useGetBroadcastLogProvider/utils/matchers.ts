export const MATCHERS = {
  broadcast:
    (data: string) =>
    (pattern: string): boolean =>
      data.startsWith(`${pattern}:`),
  eventBroadcastUrl:
    (data: string) =>
    (pattern: string): boolean =>
      data.includes(pattern),
  eventTv:
    (data: unknown) =>
    (pattern: boolean): boolean =>
      pattern && data != null
} as const;
