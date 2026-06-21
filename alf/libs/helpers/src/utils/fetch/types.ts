export interface Response {
  error?: string;
  errorCode?: string;
  status?: 'success' | 'fail' | 'error' | number;
  [key: string]: unknown;
  data?: {
    blockCode: string;
    mainAccountEmail?: string;
  };
}

export type ResolveFunction = <T extends Response>(value: T) => void;
export type RejectFunction = (reason?: unknown) => void;

export interface FetchArgsObject {
  url: string;
  body?: XMLHttpRequestBodyInit | object;
  customController?: AbortController;
  headers?: Record<string, string>;
  credentials?: RequestCredentials;
  mode?: RequestMode | string;
  timeout?: number;
}

export type FetchArgs =
  | [
      string,
      unknown?,
      Record<string, string>?,
      RequestCredentials?,
      RequestMode?,
      number?
    ]
  | [FetchArgsObject];

export type RpcResponse<T> = {
  result: T;
};
