import { checkPassword } from '../../api';
import passwordAsyncValidation from './index';

jest.mock('../../api', () => ({
  checkPassword: jest.fn((value) => Promise.resolve(value))
}));

describe('passwordAsyncValidation', () => {
  it('should call checkEmail', async () => {
    const email = 'random-email';
    const password = '123';
    const result = await passwordAsyncValidation(email);

    result.validate(password);

    const expected = { email, password };

    expect(checkPassword).toHaveBeenNthCalledWith(1, expected);
  });
});
