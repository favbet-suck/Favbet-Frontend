import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { FreshChatUserDataResponse } from './types';

export const getFreshChatUser = () =>
  post<FreshChatUserDataResponse>(apiRoutes.getFreshChatUserData, {});
