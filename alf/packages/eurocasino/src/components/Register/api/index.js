import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';

const makePost = (url, data = {}) => {
  return post(url, data).then(camelizeKeys);
};

export const initiateForgotPassword = (data) =>
  makePost(ENDPOINTS.USER.FORGOT_PASSWORD_INITIATE, data);

export const confirmForgotPassword = (data) =>
  makePost(ENDPOINTS.USER.FORGOT_PASSWORD_CONFIRM, data);
