import { camelizeKeys } from 'humps';
import { FORM_ERRORS_TYPES } from '@namespace/forms/src/constants';
import { structuringErrors } from '@namespace/forms/src/utils/structuringErrors';
import { asyncAttempt, postAsJson, validateScheme } from '@namespace/helpers';
import { saveUser } from './index';
import { saveUserResponseShema } from './schemas';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn(),
  validateScheme: jest.fn(),
  asyncAttempt: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/forms/src/constants', () => ({
  FORM_ERRORS_TYPES: {
    GLOBAL_ERROR: 'ERROR'
  }
}));
jest.mock('@namespace/forms/src/utils/structuringErrors', () => ({
  structuringErrors: jest.fn()
}));

describe('saveUser', () => {
  const mockedPostAsJson = postAsJson as jest.Mock;
  const mockedCamelizeKeys = camelizeKeys as jest.Mock;
  const mockedStructuringErrors = structuringErrors as jest.Mock;
  const mockedAsyncAttempt = asyncAttempt as jest.Mock;

  beforeEach(() => {
    mockedPostAsJson.mockClear();
    mockedCamelizeKeys.mockClear();
    mockedAsyncAttempt.mockClear();
  });

  const baseParams = {
    language: 'en',
    reCaptchaData: {
      headers: {
        'X-Captcha-Action': 'submit',
        'X-Captcha-Token': '',
        'X-Captcha-Type': 'v3'
      },
      mode: 'cors'
    },
    gender: 'mr',
    confirmAge: true,
    email: 'test@test.com',
    password: 'Mytestpass12',
    country: 'UA',
    firstName: 'Test',
    lastName: 'Test',
    promo: '',
    receiveNotifications: true,
    secretQuestion: '',
    secretQuestionAnswer: '-',
    welcomePackId: '1',
    birthdate: '1970-01-01'
  };

  it('should validate the response shema', async () => {
    const mockResponse = { data: { user_info: { id: 'u1' } } };

    mockedAsyncAttempt.mockImplementationOnce(
      jest.fn().mockResolvedValueOnce([null, mockResponse])
    );
    mockedCamelizeKeys.mockReturnValueOnce(mockResponse.data);

    await saveUser(baseParams);

    expect(validateScheme).toHaveBeenCalledWith(
      saveUserResponseShema,
      mockResponse
    );
  });

  it('should save User data', async () => {
    const mockResponse = { data: { user_info: { id: 'u1' } } };
    mockedAsyncAttempt.mockImplementationOnce(
      jest.fn().mockResolvedValueOnce([null, mockResponse])
    );
    mockedCamelizeKeys.mockImplementationOnce(
      jest.fn().mockReturnValue(mockResponse.data)
    );

    await saveUser({
      email: 'test@bet.test',
      password: 'Password1',
      country: 'Ukraine',
      firstName: 'Test',
      lastName: 'Test',
      receiveNotifications: true,
      secretQuestionAnswer: '',
      promo: '',
      birthdate: '1970-01-01',
      language: 'ua',
      phone: {
        code: '+380',
        isoCode: 'UA',
        number: '+380999999999'
      },
      confirmAge: true,
      gender: 'mr',
      secretQuestion: '',
      middleName: 'TEST',
      username: 'TEST',
      pinType: 'TEST',
      pin: '12345',
      iban: 'UA452689477611173157916913262',
      city: 'Kyiv',
      currency: 'UAH',
      citizenship: 'Ukraine',
      address: 'TEST',
      document: 'Passport',
      documentDate: '01-01-1990',
      documentNumber: '123456789',
      documentPlace: 'Kyiv',
      documentCountry: 'Ukraine',
      politicalStatus: true,
      politicalDuty: '',
      sourceOfTheAssets: '',
      politicallyExposed: '',
      clubUser: 1,
      reCaptchaData: {
        headers: {
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        },
        mode: 'cors'
      }
    });

    expect(mockedAsyncAttempt).toHaveBeenCalledWith(
      postAsJson,
      expect.objectContaining({
        url: '/service/pds/v1/users/saveuser',
        body: expect.objectContaining({
          email: 'test@bet.test',
          password: 'Password1',
          country_id: 'Ukraine',
          first_name: 'Test',
          last_name: 'Test',
          username: 'TEST',
          title: 'mr',
          agreement_receive_notifications: '1',
          answer: '',
          coupon: '',
          date_of_birth: '1970-01-01',
          lang: 'ua',
          phone_number: '+380999999999',
          question: '',
          spam_ok: 1,
          middle_name: 'TEST',
          pin_type: 'TEST',
          pin: '12345',
          iban: 'UA452689477611173157916913262',
          city: 'Kyiv',
          currency: 'UAH',
          citizenship: 'Ukraine',
          adress: 'TEST',
          document_type_id: 'Passport',
          document_date: '01-01-1990',
          document_number: '123456789',
          document_place: 'Kyiv',
          document_country: 'Ukraine',
          politicalDuty: '',
          politicallyExposed: '',
          politicalStatus: '1',
          sourceOfTheAssets: '',
          fav_bet_club_user: 1
        }),
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        })
      })
    );
  });

  it('should save User data with political status and defined source of assets', async () => {
    const mockResponse = { data: { user_info: { id: 'u1' } } };
    mockedAsyncAttempt.mockImplementationOnce(
      jest.fn().mockResolvedValueOnce([null, mockResponse])
    );
    mockedCamelizeKeys.mockImplementationOnce(
      jest.fn().mockReturnValue(mockResponse.data)
    );

    await saveUser({
      email: 'test@bet.test',
      password: 'Password1',
      country: 'Ukraine',
      firstName: 'Test',
      lastName: 'Test',
      receiveNotifications: true,
      secretQuestionAnswer: '',
      promo: '',
      birthdate: '1970-01-01',
      language: 'ua',
      phone: {
        code: '+380',
        isoCode: 'UA',
        number: '+380999999999'
      },
      confirmAge: true,
      gender: 'mr',
      secretQuestion: '',
      middleName: 'TEST',
      username: 'TEST',
      pinType: 'TEST',
      pin: '12345',
      iban: 'UA452689477611173157916913262',
      city: 'Kyiv',
      currency: 'UAH',
      citizenship: 'Ukraine',
      address: 'TEST',
      document: 'Passport',
      documentDate: '01-01-1990',
      documentNumber: '123456789',
      documentPlace: 'Kyiv',
      documentCountry: 'Ukraine',
      politicalStatus: true,
      politicalDuty: 'I am acting in a public capacity',
      sourceOfTheAssets: 'Compensation',
      politicallyExposed: 'Member of the Council of Central Banks',
      clubUser: 1,
      reCaptchaData: {
        headers: {
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        },
        mode: 'cors'
      }
    });

    expect(mockedAsyncAttempt).toHaveBeenCalledWith(
      postAsJson,
      expect.objectContaining({
        url: '/service/pds/v1/users/saveuser',
        body: expect.objectContaining({
          email: 'test@bet.test',
          password: 'Password1',
          country_id: 'Ukraine',
          first_name: 'Test',
          last_name: 'Test',
          username: 'TEST',
          title: 'mr',
          agreement_receive_notifications: '1',
          answer: '',
          coupon: '',
          date_of_birth: '1970-01-01',
          lang: 'ua',
          phone_number: '+380999999999',
          question: '',
          spam_ok: 1,
          middle_name: 'TEST',
          pin_type: 'TEST',
          pin: '12345',
          iban: 'UA452689477611173157916913262',
          city: 'Kyiv',
          currency: 'UAH',
          citizenship: 'Ukraine',
          adress: 'TEST',
          document_type_id: 'Passport',
          document_date: '01-01-1990',
          document_number: '123456789',
          document_place: 'Kyiv',
          document_country: 'Ukraine',
          politicalDuty: 'I am acting in a public capacity',
          sourceOfTheAssets: 'Compensation',
          politicallyExposed: 'Member of the Council of Central Banks',
          politicalStatus: '1',
          fav_bet_club_user: 1
        }),
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        })
      })
    );
  });

  it('should save User data with custom source of assets', async () => {
    const mockResponse = { data: { user_info: { id: 'u1' } } };
    mockedAsyncAttempt.mockImplementationOnce(
      jest.fn().mockResolvedValueOnce([null, mockResponse])
    );
    mockedCamelizeKeys.mockImplementationOnce(
      jest.fn().mockReturnValue(mockResponse.data)
    );

    await saveUser({
      email: 'test@bet.test',
      password: 'Password1',
      country: 'Ukraine',
      firstName: 'Test',
      lastName: 'Test',
      receiveNotifications: true,
      secretQuestionAnswer: '',
      promo: '',
      birthdate: '1970-01-01',
      language: 'ua',
      phone: {
        code: '+380',
        isoCode: 'UA',
        number: '+380999999999'
      },
      confirmAge: true,
      gender: 'mr',
      secretQuestion: '',
      middleName: 'TEST',
      username: 'TEST',
      pinType: 'TEST',
      pin: '12345',
      iban: 'UA452689477611173157916913262',
      city: 'Kyiv',
      currency: 'UAH',
      citizenship: 'Ukraine',
      address: 'TEST',
      document: 'Passport',
      documentDate: '01-01-1990',
      documentNumber: '123456789',
      documentPlace: 'Kyiv',
      documentCountry: 'Ukraine',
      politicalStatus: true,
      politicalDuty: 'I am acting in a public capacity',
      sourceOfTheAssets: undefined,
      customInputName: 'Custom',
      politicallyExposed: 'Member of the Council of Central Banks',
      clubUser: 1,
      reCaptchaData: {
        headers: {
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        },
        mode: 'cors'
      }
    });

    expect(mockedAsyncAttempt).toHaveBeenCalledWith(
      postAsJson,
      expect.objectContaining({
        url: '/service/pds/v1/users/saveuser',
        body: expect.objectContaining({
          email: 'test@bet.test',
          password: 'Password1',
          country_id: 'Ukraine',
          first_name: 'Test',
          last_name: 'Test',
          username: 'TEST',
          title: 'mr',
          agreement_receive_notifications: '1',
          answer: '',
          coupon: '',
          date_of_birth: '1970-01-01',
          lang: 'ua',
          phone_number: '+380999999999',
          question: '',
          spam_ok: 1,
          middle_name: 'TEST',
          pin_type: 'TEST',
          pin: '12345',
          iban: 'UA452689477611173157916913262',
          city: 'Kyiv',
          currency: 'UAH',
          citizenship: 'Ukraine',
          adress: 'TEST',
          document_type_id: 'Passport',
          document_date: '01-01-1990',
          document_number: '123456789',
          document_place: 'Kyiv',
          document_country: 'Ukraine',
          politicalDuty: 'I am acting in a public capacity',
          sourceOfTheAssets: 'Custom',
          politicallyExposed: 'Member of the Council of Central Banks',
          politicalStatus: '1',
          fav_bet_club_user: 1
        }),
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          'X-Captcha-Action': 'submit',
          'X-Captcha-Token': '',
          'X-Captcha-Type': 'v3'
        })
      })
    );
  });

  it('should return error messages', async () => {
    const mockResponse = { data: {} };
    mockedAsyncAttempt.mockResolvedValueOnce([null, mockResponse]);
    mockedCamelizeKeys.mockReturnValueOnce({});
    mockedStructuringErrors.mockReturnValueOnce([{ key: 'ERROR' }]);

    await expect(saveUser(baseParams)).rejects.toEqual([{ key: 'ERROR' }]);
  });

  it('should return predefined error message', async () => {
    const mockError = { error: 'yes', errorCode: '1500' };
    mockedAsyncAttempt.mockResolvedValueOnce([mockError, null]);

    await expect(saveUser(baseParams)).rejects.toEqual([
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: 'yes',
        message: 'accountingMessages.1500'
      }
    ]);
  });

  it('should return error if send question: null, answer: null', async () => {
    const mockError = { error: 'yes', errorCode: 'pds-_3' };
    mockedAsyncAttempt.mockResolvedValueOnce([mockError, null]);
    const params = {
      ...baseParams,
      secretQuestion: null,
      secretQuestionAnswer: null
    };
    // @ts-expect-error Testing invalid input (nulls) to reach error path
    await expect(saveUser(params)).rejects.toEqual([
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: 'yes',
        message: 'accountingMessages.pds-_3'
      }
    ]);
  });
});
