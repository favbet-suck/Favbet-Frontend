import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { changeUserPassword } from '.';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn()
}));

describe('changeUserPassword', () => {
  it('should call changeUserPassword', async () => {
    const expectedData = {
      url: apiRoutes.changeUserPassword,
      body: {
        old_password: 'Qwer1234',
        new_password: 'Password1',
        password_repeat: 'Password1'
      },
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': '107213'
      }
    };

    await changeUserPassword({
      id: 107213,
      oldPassword: 'Qwer1234',
      newPassword: 'Password1',
      confirmPassword: 'Password1'
    });

    expect(postAsJson).toHaveBeenCalledWith(expectedData);
  });
});
