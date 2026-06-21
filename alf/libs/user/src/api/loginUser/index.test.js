import { camelizeKeys } from 'humps';
import { postAsJson, postAsUriParameters } from '@namespace/helpers';
import { loginUser } from '.';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest.fn(),
  postAsJson: jest.fn()
}));

describe('loginUser', () => {
  beforeEach(() => {
    process.env.USE_OLD_LOGIN_API_ENDPOINT = false;
  });

  it('calls old API with expected body', async () => {
    postAsUriParameters.mockResolvedValue({});
    process.env.USE_OLD_LOGIN_API_ENDPOINT = 'true';

    const url = '/accounting/api/login';
    const body = {
      captcha: 'qwe120',
      password: 'Password1',
      username: 'testuset@bet.test',
      affiliateParams: {}
    };

    await loginUser(body);

    expect(postAsUriParameters).toHaveBeenCalledWith(
      url,
      {
        captcha: 'qwe120',
        password: 'Password1',
        username: 'testuset@bet.test',
        affiliateParams: {}
      },
      false,
      false,
      undefined
    );
  });

  it('throw Error when old API return error', async () => {
    process.env.USE_OLD_LOGIN_API_ENDPOINT = 'true';
    const mockResponse = {
      error: { error: 'yes', message: 'Invalid credentials' }
    };
    const message = 'Invalid credentials';

    camelizeKeys.mockReturnValue('Invalid credentials');

    postAsUriParameters.mockResolvedValue(mockResponse);

    await expect(
      loginUser({ username: 'test', password: 'pas', captcha: 'qwe120' })
    ).rejects.toThrow(message);
  });

  it('calls authUser API with expected body', async () => {
    const mockResponse = { user: { id: 1 } };
    postAsJson.mockResolvedValue(mockResponse);

    const body = {
      captcha: 'qwe120',
      password: 'Password1',
      username: 'testuset@bet.test',
      type: 'email'
    };
    const expectedBody = {
      captcha: 'qwe120',
      password: 'Password1',
      type: 'email',
      key: 'testuset@bet.test'
    };
    const headers = { 'Content-Type': 'application/json' };
    const url = '/service/pds/v1/users/sign_in';

    await loginUser(body);

    expect(postAsJson).toHaveBeenCalledWith({
      url,
      body: expectedBody,
      headers
    });
  });

  it('resolves with response', async () => {
    const mockResponse = { user: { id: 123 } };
    postAsJson.mockResolvedValue(mockResponse);

    const result = await loginUser({
      username: 'user2',
      password: 'pass2',
      captcha: 'captcha2'
    });

    expect(result).toEqual(mockResponse);
  });
});
