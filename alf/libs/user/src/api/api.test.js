import { camelizeKeys } from 'humps';
import { post, postAsUriParameters } from '@namespace/helpers';
import apiRoutes from './apiRoutes';
import {
  changeUser,
  confirmDocuments,
  createBankAccount,
  deleteBankAccount,
  getBankAccounts,
  getDocVerificationFormUrl,
  getIbanCards,
  getUser,
  getVerificationOptions,
  saveDocuments,
  saveIbanCard,
  setUserNotifications,
  updateBankAccount,
  updatePhone,
  updateUser,
  uploadDocuments
} from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn(),
  postAsUriParameters: jest.fn(),
  get: jest.fn(),
  post: jest.fn(),
  getLocalStorageValue: jest.fn().mockReturnValue(''),
  getSessionStorageValue: jest.fn().mockReturnValue(''),
  getCountryIdFromCookie: jest.fn(),
  LOCAL_STORAGE_KEYS: {},
  SESSION_STORAGE_KEYS: {},
  SEGMENT_FIELDS: {},
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('lodash/isEmpty', () => jest.fn());

describe('uploadDocuments', () => {
  const files = ['file1', 'file1'];

  it('should upload documents', async () => {
    const mockFetchResponse = {
      ok: true,
      status: 200
    };

    global.fetch = jest.fn().mockResolvedValueOnce(mockFetchResponse);

    const result = await uploadDocuments(files);
    const formData = new FormData();

    for (const file of files) {
      formData.append('upload', file);
    }

    expect(result).toEqual(mockFetchResponse);
  });

  it('should return error', async () => {
    const mockFetchResponse = {
      ok: false,
      status: 404
    };

    global.fetch = jest.fn().mockResolvedValueOnce(mockFetchResponse);

    const result = await uploadDocuments(files);

    expect(result).toEqual({
      type: 'error',
      status: mockFetchResponse.status
    });
  });
});

describe('getBankAccounts', () => {
  it('should call getBankAccounts', async () => {
    const mockResponse = { response: { bankAccounts: [] } };
    postAsUriParameters.mockResolvedValueOnce(mockResponse);

    const result = await getBankAccounts();

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.getBankAccounts,
      {}
    );

    expect(result).toEqual(camelizeKeys(mockResponse.response));
  });
});

describe('createBankAccount', () => {
  it('should call createBankAccount', async () => {
    const mockResponse = {
      error: 'no',
      response: true
    };
    postAsUriParameters.mockResolvedValue(mockResponse);

    const result = await createBankAccount({
      accountName: 'TEST',
      bankName: 'TEST',
      bankAccount: '12535124215',
      unpBank: 'TEST',
      personalUserBankAccount: '126921',
      bik: '2145096',
      bankAccountId: '2058371'
    });

    expect(result).toEqual(mockResponse);
  });

  it('should return error', async () => {
    const mockResponse = {
      error: 'yes',
      error_code: 'accounting_error_6'
    };
    postAsUriParameters.mockResolvedValue(mockResponse);

    await expect(createBankAccount({})).rejects.toThrow('accounting_error_6');
  });
});

describe('deleteBankAccount', () => {
  it('should call deleteBankAccount', async () => {
    deleteBankAccount(107213);

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.deleteBankAccount,
      {
        bank_acc_id: 107213
      }
    );
  });
});

describe('updateBankAccount', () => {
  it('should call updateBankAccount', async () => {
    const data = {
      accountName: 'TEST',
      bankName: 'TEST',
      bankAccount: '4114568123415519',
      bankAccountId: '107213'
    };
    updateBankAccount(data);

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.updateBankAccount,
      {
        account_name: data.accountName,
        bank_name: data.bankName,
        bank_account: data.bankAccount,
        bank_acc_id: data.bankAccountId
      }
    );
  });
});

describe('updateUser', () => {
  it('should call updateUser', async () => {
    postAsUriParameters.mockResolvedValueOnce({
      error: 'no',
      error_code: '500'
    });

    const result = await updateUser({
      username: 'test',
      email: 'testuser@bet.test'
    });

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.updateUser,
      {
        username: 'test',
        email: 'testuser@bet.test'
      },
      false,
      true
    );
    expect(result).toBe(true);
  });
});

describe('setUserNotifications', () => {
  it('should call setUserNotifications', async () => {
    setUserNotifications('TEST');

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.setUserNotifications,
      {
        source_of_notifications: JSON.stringify('TEST')
      }
    );
  });
});

describe('updatePhone', () => {
  it('should call updatePhone', async () => {
    updatePhone('+380991711312', '107213');

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.changeUser, {
      phone: '+380991711312',
      user_id: '107213'
    });
  });
});

describe('changeUser', () => {
  it('should call changeUser', async () => {
    const expectedData = {
      user_id: '107213',
      adress: 'TEST',
      city: 'Kyiv',
      phone: '+380502134486',
      zip: '02100'
    };

    await changeUser({
      id: '107213',
      adress: 'TEST',
      city: 'Kyiv',
      phone: '+380502134486',
      zip: '02100'
    });

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.changeUser,
      expectedData,
      false,
      true
    );
  });
});

describe('getIbanCards', () => {
  it('should call getIbanCards', async () => {
    postAsUriParameters.mockResolvedValueOnce({ response: true });

    const result = await getIbanCards({});

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.getIbans, {});
    expect(result).toEqual(true);
  });
});

describe('saveIbanCard', () => {
  it('should call saveIbanCard', async () => {
    await saveIbanCard('IbanCard');

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.addIban,
      'IbanCard'
    );
  });
});

describe('saveDocuments', () => {
  it('should call saveDocuments', async () => {
    postAsUriParameters.mockResolvedValueOnce({
      success: true
    });

    const result = await saveDocuments({
      documentPlaceDate: '1990-01-01',
      documentNumber: '213986',
      documentPlace: 'Kyiv',
      documentTypeId: '1',
      citizenship: 'Ukraine',
      pin: '02100'
    });

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.saveDocuments, {
      doc_date: '1990-01-01',
      doc_number: '213986',
      doc_place: 'Kyiv',
      document_type_id: '1',
      citizenship: 'Ukraine',
      pin: '02100'
    });
    expect(result).toEqual({
      success: true
    });
  });
});

describe('confirmDocuments', () => {
  it('should call confirmDocuments', async () => {
    const result = await confirmDocuments({
      citizenship: 'UA',
      documentTypeId: '1',
      documentNumber: '213986',
      language: 'uk'
    });

    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.confirmDocuments,
      {
        citizenship: 'UA',
        document_type_id: '1',
        doc_number: '213986',
        lang: 'uk'
      }
    );
    expect(result).toEqual(undefined);
  });
});

describe('getVerificationOptions', () => {
  it('should call getVerificationOptions', async () => {
    const mockResponse = { options: ['passport', 'idCard'] };
    post.mockResolvedValueOnce(mockResponse);

    const result = await getVerificationOptions({
      countryCode: 'UA'
    });

    expect(post).toHaveBeenCalledWith({
      mode: 'cors',
      url: apiRoutes.getDocVerificationOptions,
      body: { country_code: 'UA' }
    });
    expect(result).toEqual(mockResponse);
  });
});

describe('getDocVerificationFormUrl', () => {
  it('should call getDocVerificationFormUrl', async () => {
    const mockParams = {
      country: 'ГФ',
      documentNumber: '57820123',
      documentTypeId: 'ID',
      language: 'uk',
      email: 'testuser@bet.test',
      serviceId: '125',
      urlSuccess: 'TEST',
      urlFailure: 'TEST',
      urlType: 'web'
    };
    const mockResponse = { url: '/service/verification_get_available' };
    post.mockResolvedValueOnce(mockResponse);

    const result = await getDocVerificationFormUrl(mockParams);

    expect(post).toHaveBeenCalledWith({
      mode: 'cors',
      url: apiRoutes.getAccVerificationFormUrl,
      body: {
        country: mockParams.country,
        doc_number: mockParams.documentNumber,
        document_type_id: mockParams.documentTypeId,
        lang: mockParams.language,
        email: mockParams.email,
        service_id: mockParams.serviceId,
        url_success: mockParams.urlSuccess,
        url_failure: mockParams.urlFailure,
        url_type: 'web'
      }
    });
    expect(result).toEqual(mockResponse);
  });

  it('should call getDocVerificationFormUrl with correct arguments when isNewURL is true', async () => {
    const mockParams = {
      userId: '107213',
      partnerId: '88',
      cashdeskId: '82301',
      country: 'ГФ',
      documentNumber: '57820123',
      documentTypeId: 'ID',
      language: 'uk',
      email: 'testuser@bet.test',
      serviceId: '125',
      urlSuccess: 'TEST',
      urlFailure: 'TEST',
      urlType: 'web',
      isNewURL: true
    };
    const mockResponse = { url: '/service/verification_get_available' };
    post.mockResolvedValueOnce(mockResponse);

    const result = await getDocVerificationFormUrl(mockParams);

    expect(post).toHaveBeenCalledWith({
      mode: 'cors',
      url: apiRoutes.getAccVerificationFormUrl,
      body: {
        user_id: undefined,
        partner_id: undefined,
        cashdesk: undefined,
        country: mockParams.country,
        doc_number: mockParams.documentNumber,
        document_type_id: mockParams.documentTypeId,
        lang: mockParams.language,
        email: mockParams.email,
        service_id: mockParams.serviceId,
        url_success: mockParams.urlSuccess,
        url_failure: mockParams.urlFailure,
        url_type: 'web'
      }
    });
    expect(result).toEqual(mockResponse);
  });
});

describe('getUser', () => {
  const mockSsid = '123-abc';
  const mockResponse = {
    status: 'success',
    data: {
      account: {
        id: 12345
      }
    }
  };

  beforeEach(() => {
    post.mockResolvedValue(mockResponse);
  });

  it('should call post with correct parameters', async () => {
    await getUser({ ssid: mockSsid });

    expect(post).toHaveBeenCalledWith({
      url: apiRoutes.getUser,
      body: { ssid: mockSsid }
    });
  });

  it('should return the result from post', async () => {
    const result = await getUser({ ssid: mockSsid });

    expect(result).toEqual(mockResponse);
  });
});
