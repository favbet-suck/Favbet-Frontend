import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';

const makePost = (url, data = {}) => {
  return post(url, data).then(camelizeKeys);
};

export const initiateForgotPassword = ({ isBffRequest = true, ...data }) => {
  return makePost(
    isBffRequest
      ? ENDPOINTS.USER.FORGOT_PASSWORD_INITIATE
      : ENDPOINTS.USER.FORGOT_PASSWORD_INITIATE_V2,
    data
  );
};

export const confirmForgotPassword = ({ isBffRequest = true, ...data }) => {
  return makePost(
    isBffRequest
      ? ENDPOINTS.USER.FORGOT_PASSWORD_CONFIRM
      : ENDPOINTS.USER.FORGOT_PASSWORD_CONFIRM_V2,
    data
  );
};
