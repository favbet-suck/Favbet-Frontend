import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { setNewPassword } from '.';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn()
}));

const mockedBody = {
  password: 'Testpass1',
  token: 'test-token'
};

describe('user/src/api/setNewPassword', () => {
  it('should call postAsJson with correct data', async () => {
    await setNewPassword(mockedBody);

    expect(postAsJson).toHaveBeenCalledWith({
      url: apiRoutes.setNewPassword,
      body: mockedBody
    });
  });
});
