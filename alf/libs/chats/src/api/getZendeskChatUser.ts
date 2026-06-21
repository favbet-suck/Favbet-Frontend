import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

type ZendeskChatAuthResponse = {
  data?: {
    jwt?: string;
  };
  status?: string;
};

export const getZendeskChatUser = (): Promise<ZendeskChatAuthResponse> =>
  post<ZendeskChatAuthResponse>(apiRoutes.getZendeskChatUser, {});

export const getZendeskClassicChatUser = (): Promise<ZendeskChatAuthResponse> =>
  post<ZendeskChatAuthResponse>(apiRoutes.getZendeskClassicChatUser, {});
