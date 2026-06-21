import { getToastMessage } from '.';

describe('getToastMessage', () => {
  it('should return message with email if index is 0', () => {
    const result = getToastMessage(0);
    expect(result).toEqual('web.forgotpassword.email.toast.emailexists');
  });

  it('should return message with number if index is 1', () => {
    const result = getToastMessage(1);
    expect(result).toEqual('web.forgotpassword.phone.toast.numberexists');
  });

  it('should return empty string if index is 5', () => {
    const result = getToastMessage(5);
    expect(result).toEqual('');
  });
});
