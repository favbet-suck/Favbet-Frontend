import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { logoutUser } from '.';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn()
}));

describe('logoutUser', () => {
  it('should call logoutUser', async () => {
    logoutUser(107213);

    expect(postAsJson).toHaveBeenCalledWith(apiRoutes.logout, {
      user_id: 107213
    });
  });
});
