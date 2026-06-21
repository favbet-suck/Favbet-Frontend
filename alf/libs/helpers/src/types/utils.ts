export interface Logger {
  error: (message: string) => void;
  debug: (message: string) => void;
}

export interface FetchOptions {
  isSSR?: boolean;
  headers?: Record<string, string>;
  logger?: Logger;
  timeout?: number;
}

export type ValueOf<T> = T[keyof T];

export type CurrencyCodesType =
  | 'EUR'
  | 'USD'
  | 'UAH'
  | 'HRK'
  | 'RON'
  | 'BRL'
  | 'CLP'
  | 'GBP'
  | 'INR'
  | 'MDL'
  | 'MXN'
  | 'NOK'
  | 'PEN'
  | 'PLN'
  | 'TMT';
