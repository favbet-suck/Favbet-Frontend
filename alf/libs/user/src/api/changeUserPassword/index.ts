import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { Body, ChangeUserPasswordArgs } from './types';

export const changeUserPassword = async ({
  id,
  oldPassword,
  newPassword,
  confirmPassword
}: ChangeUserPasswordArgs) => {
  const body: Body = {
    old_password: oldPassword,
    new_password: newPassword,
    password_repeat: confirmPassword
  };

  return postAsJson({
    url: apiRoutes.changeUserPassword,
    body,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': `${id}`
    }
  });
};
