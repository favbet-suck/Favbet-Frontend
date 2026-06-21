export const tryParseJson = <T = unknown>(
  v: unknown,
  defaultValue: T | [] = []
): T | [] => {
  if (v === null || v === undefined) {
    return defaultValue;
  }

  if (Array.isArray(v) || typeof v === 'object') {
    return v as T;
  }

  try {
    return JSON.parse(v as string) as T;
  } catch {
    return defaultValue;
  }
};
