import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, postAsJson } from '@namespace/helpers';

export const sendVerificationEmail = async ({ pdsEmailVerificationApi }) => {
  pdsEmailVerificationApi
    ? postAsJson(ENDPOINTS.USER.GET_TOKEN, {}).then((d) => {
        const { errorCode } = camelizeKeys(d);
        if (errorCode) {
          throw errorCode;
        }
      })
    : post('/accounting/api/v1/email-tokens');
};

export const emailConfirmation = async (token) =>
  postAsJson(ENDPOINTS.USER.CONFIRM_EMAIL, {
    token_id: token
  }).then((data) => camelizeKeys(data));
