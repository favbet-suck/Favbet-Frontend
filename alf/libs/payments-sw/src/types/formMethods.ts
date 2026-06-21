export type FormMethods = {
  setValue: (name: string, value: string) => void;
  resetField: (name: string) => void;
  setError: (
    name: string,
    error: { type?: string; message?: string | string[] }
  ) => void;
};
