import { get } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

export type WebimInfoResponse = {
  response?: Record<string, unknown>;
};

export const getWebimInfo = (): Promise<WebimInfoResponse> =>
  get<WebimInfoResponse>(apiRoutes.getWebimInfo);
