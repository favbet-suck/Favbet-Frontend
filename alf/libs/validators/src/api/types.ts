export type ApiReturn = Promise<{ error: boolean; errorCode?: string }>;

export type ApiFieldResponse = {
  error?: string;
  error_code?: string;
  errorCode?: string;
  value?: string;
};
