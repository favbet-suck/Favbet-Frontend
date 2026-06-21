import { normalizeUserData } from './index';

describe('user/src/utils/normalizeUserData', () => {
  it('normalizeUserData with phone number', () => {
    const mockUserInfo = {
      account: {
        phoneNumber: '+380961345672'
      }
    };
    const newUserData = normalizeUserData(mockUserInfo);

    expect(newUserData).toEqual({ account: { phoneNumber: '+380961345672' } });
  });
});
