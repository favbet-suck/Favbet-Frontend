import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

type UpdateFreshChatUserData = {
  restoreId?: string;
};

type UpdateFreshChatUserResponse = Record<string, unknown>;

export const updateFreshChatUser = (
  data: UpdateFreshChatUserData
): Promise<UpdateFreshChatUserResponse> =>
  post<UpdateFreshChatUserResponse>(apiRoutes.updateFreshChatUserData, data);
