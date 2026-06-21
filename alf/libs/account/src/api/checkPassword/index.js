import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';

export const checkPassword = ({ userId, password }) =>
  post(`/accounting/api/v1/users/${userId}/check-password`, {
    password
  }).then(camelizeKeys);
