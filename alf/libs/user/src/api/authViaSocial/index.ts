import { camelizeKeys } from 'humps';
import { standartPost } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { AuthViaSocialParams } from './types';

export const authViaSocial = ({
  type,
  token,
  authType,
  welcomePackId
}: AuthViaSocialParams) =>
  standartPost({
    url: apiRoutes.authViaSocial,
    body: {
      sn: type,
      sn_token: token,
      type: authType,
      welcome_pack_id: welcomePackId
    }
  })
    .then(camelizeKeys)
    .catch((error) => error);
