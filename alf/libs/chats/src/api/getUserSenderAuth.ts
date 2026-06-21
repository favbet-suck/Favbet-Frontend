import { standartPost } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

type GetUserSenderAuthParams = {
  partnerId: string;
};

type GetUserSenderAuthResponse = {
  response?: {
    key?: string;
  };
};

export const getUserSenderAuth = ({
  partnerId
}: GetUserSenderAuthParams): Promise<GetUserSenderAuthResponse> =>
  standartPost<GetUserSenderAuthResponse>(apiRoutes.getSenderAuth, {
    partnerId
  });
