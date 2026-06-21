import { ENDPOINTS } from '@namespace/endpoints';

export const apiRoutes = {
  getFreshChatUserData: ENDPOINTS.USER.GET_FRESH_CHAT_USER_DATA,
  getSenderAuth: ENDPOINTS.USER.GET_SENDER_AUTH,
  getWebimInfo: ENDPOINTS.USER.GET_WEBIM_INFO,
  updateFreshChatUserData: ENDPOINTS.USER.UPDATE_FRESH_CHAT_USER_DATA,
  getZendeskChatUser: ENDPOINTS.USER.GET_ZENDESK_CHAT_USER,
  getZendeskClassicChatUser: ENDPOINTS.USER.GET_ZENDESK_CHAT_CLASSIC_USER
};
