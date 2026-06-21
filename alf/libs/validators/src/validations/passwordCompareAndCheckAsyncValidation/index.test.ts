import { checkPassword } from '../../api';
import passwordCompareAndCheckAsync from '.';

jest.mock('../../api', () => ({
  checkPassword: jest.fn()
}));

describe('libs/validators/passwordCompareAndCheckAsync', () => {
  it('should call "checkPassword" for different passwords', async () => {
    const EMAIL = 'random-password';
    const NEW_PASSWORD = 'new-password';
    const compareFn = () => true;
    const data = {
      email: EMAIL,
      compareFn
    };

    const validator = passwordCompareAndCheckAsync(data);
    const expected = { email: EMAIL, password: NEW_PASSWORD };

    await validator.validate(NEW_PASSWORD);

    expect(checkPassword).toHaveBeenNthCalledWith(1, expected);
  });
});
