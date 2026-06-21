export interface IError {
  errorCode?: string;
  message?: string;
}

export interface IApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  meta?: {
    total: number;
  };
}

export interface IApiResponseV2<T> {
  data: {
    items: T;
  };
  status: 'success' | 'error';
  meta?: {
    page_number?: number;
    page_size?: number;
    page_count?: number;
    total_count?: number;
  };
}
