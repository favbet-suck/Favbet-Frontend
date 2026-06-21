export type Logger = {
  error: (message: string, error?: unknown) => void;
  debug: (message: string) => void;
};
