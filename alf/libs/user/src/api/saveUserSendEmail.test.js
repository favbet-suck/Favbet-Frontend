import { postAsUriParameters } from '@namespace/helpers';
import { saveUserSendEmail } from './saveUserSendEmail';

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest.fn()
}));

describe('saveUserSendEmail', () => {
  const mockUserData = {
    email: 'testuser@bet.test',
    password: 'Password1',
    country: 'UA',
    firstName: 'TEST',
    lastName: 'TEST',
    middleName: 'TEST',
    birthdate: '1990-01-01',
    gender: 'male',
    phone: {
      code: '+38',
      number: '0961247654'
    },
    secretQuestion: 'TEST',
    secretQuestionAnswer: 'TEST',
    confirmAge: true,
    receiveNotifications: true,
    promo: 'TEST',
    pin: '12345',
    pinType: 'TEST',
    city: 'TEST',
    zip: '12345',
    address: 'TEST',
    language: 'en-US'
  };

  it('should call postAsUriParameters with the correct arguments', async () => {
    const expectedBody = {
      email: mockUserData.email,
      password: mockUserData.password,
      country_id: mockUserData.country,
      first_name: mockUserData.firstName,
      last_name: mockUserData.lastName,
      middle_name: mockUserData.middleName,
      date_of_birth: mockUserData.birthdate,
      title: mockUserData.gender,
      phone_number: `${mockUserData.phone.code}${mockUserData.phone.number}`,
      question: mockUserData.secretQuestion,
      answer: mockUserData.secretQuestionAnswer,
      spam_ok: mockUserData.confirmAge ? 1 : 0,
      agreement_receive_notifications: mockUserData.receiveNotifications
        ? 1
        : 0,
      coupon: mockUserData.promo,
      lang: mockUserData.language,
      fav_bet_club_user: 1,
      pin: mockUserData.pin,
      pin_type: mockUserData.pinType,
      city: mockUserData.city,
      zip: mockUserData.zip,
      adress: mockUserData.address
    };

    const mockResponse = {
      success: true
    };

    postAsUriParameters.mockResolvedValue(mockResponse);

    const response = await saveUserSendEmail(mockUserData);

    expect(postAsUriParameters).toHaveBeenCalledTimes(1);
    expect(postAsUriParameters).toHaveBeenCalledWith(
      '/accounting/api/prepare_reg',
      expectedBody
    );
    expect(response).toEqual(mockResponse);
  });
});
