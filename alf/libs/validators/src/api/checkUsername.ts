import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { ApiFieldResponse } from '@alf/validators/src/api/types';
import { postAsUriParameters } from '@namespace/helpers';
import apiRoutes from './apiRoutes';

export const checkUsername = (username: string) =>
  postAsUriParameters<{ username: ApiFieldResponse }>(apiRoutes.checkUsername, {
    username
  })
    .then(camelizeKeys)
    .then((response: { username?: ApiFieldResponse }) => {
      const { username: userNameData } = response || {};

      if (!userNameData) {
        return { error: false };
      }
      const { error = '', errorCode = '' } = userNameData;

      return {
        error: error === 'yes' && !isEmpty(response.username),
        errorCode: errorCode || ''
      };
    });
