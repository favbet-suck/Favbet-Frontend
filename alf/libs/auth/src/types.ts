export type AuthViaSocialResponse = {
  status: string;
  errorCode?: string;
  error_code?: string;
  data: {
    newReg: boolean;
  };
};
