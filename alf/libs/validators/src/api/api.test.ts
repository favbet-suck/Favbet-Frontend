import { camelizeKeys } from 'humps';
import { postAsUriParameters } from '@namespace/helpers';
import apiRoutes from './apiRoutes';
import {
  checkAddress,
  checkCity,
  checkDate,
  checkDocument,
  checkEmail,
  checkInn,
  checkPersonalCode,
  checkZip
} from './index';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest.fn(),
  get: jest.fn(),
  post: jest.fn(),
  getLocalStorageValue: jest.fn().mockReturnValue(''),
  LOCAL_STORAGE_KEYS: {}
}));

jest.mock('lodash/isEmpty', () => jest.fn());

const postAsUriParametersMock = postAsUriParameters as jest.Mock;
const camelizeKeysMock = camelizeKeys as jest.Mock;

describe('checkDocument', () => {
  it('should call checkDocument', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      document_number: {
        error: 'no',
        error_code: null
      }
    });

    const result = await checkDocument(1, 'EF65214');

    expect(result).toEqual({ error: false, errorCode: '' });
    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkDoc, {
      document_type_id: 1,
      document_number: 'EF65214'
    });
  });

  it('should return error', async () => {
    const mockResponse = {
      document_number: {
        error: 'yes',
        error_code: 'accounting_error'
      }
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    const result = await checkDocument(1, 'EF65214');

    expect(result).toEqual({ error: true, errorCode: 'accounting_error' });
    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkDoc, {
      document_type_id: 1,
      document_number: 'EF65214'
    });
  });
});

describe('checkDate', () => {
  it('should call checkDate', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      dt: {
        error: 'no',
        errorCode: null
      }
    });

    const result = await checkDate('1990-01-01');

    expect(result).toEqual({ error: false, errorCode: '' });
    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkDate, {
      dt: '1990-01-01'
    });
  });
});

describe('checkPersonalCode', () => {
  it('should call checkPersonalCode', async () => {
    const mockResponse = {
      pin: {
        error: 'yes',
        errorCode: 'invalid_pin'
      }
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const result = await checkPersonalCode({
      pin: '548236',
      nationality: 'UA',
      pinType: '1'
    });

    expect(result).toEqual({ error: true, errorCode: 'invalid_pin' });
    expect(postAsUriParameters).toHaveBeenCalledWith(
      apiRoutes.checkPersonalCode,
      {
        pin: '548236',
        nationality: 'UA',
        pin_type: '1'
      }
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
  });

  it('should return error', async () => {
    const mockResponse = {
      pin: null
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const result = await checkPersonalCode({
      pin: '',
      nationality: '',
      pinType: ''
    });

    expect(result).toEqual({ error: false });
  });
});

describe('checkCity', () => {
  it('should call checkCity', async () => {
    const mockResponse = {
      city: {
        error: 'no',
        errorCode: null,
        value: 'Kyiv'
      }
    };
    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const result = await checkCity('Kyiv');

    expect(result).toEqual({
      error: false,
      errorCode: null,
      value: 'Kyiv'
    });
  });

  it('should return error', async () => {
    const mockResponse = {
      city: {
        error: 'yes',
        errorCode: 'invalid_city',
        value: ''
      }
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const result = await checkCity('New York');

    expect(result).toEqual({
      error: true,
      errorCode: 'invalid_city',
      value: ''
    });
  });

  it('should return city data is false', async () => {
    const mockResponse = {
      city: null
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const result = await checkCity('New York');

    expect(result).toEqual({
      error: false
    });
  });
});

describe('checkAddress', () => {
  it('should call checkAddress', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      adress: { error: 'no', error_code: '' }
    });
    const result = await checkAddress('123 Main St');

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkAddress, {
      adress: '123 Main St'
    });
    expect(result).toEqual({
      error: false
    });
  });
});

describe('checkZip', () => {
  it('should call checkZip', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      zip: {
        error: 'no',
        errorCode: '',
        value: '02100'
      }
    });

    const result = await checkZip('02100');

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkZip, {
      zip: '02100'
    });
    expect(result).toEqual({
      error: false
    });
  });
});

describe('checkEmail', () => {
  it('should call checkEmail', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      email: { error: 'no', error_code: '' }
    });

    const result = await checkEmail('testuser@bet.test');

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkEmail, {
      email: 'testuser@bet.test'
    });
    expect(result).toEqual({
      error: false,
      errorCode: ''
    });
  });
});

describe('checkInn', () => {
  it('should call checkInn', async () => {
    postAsUriParametersMock.mockResolvedValueOnce({
      inn: { error: 'no', error_code: '' }
    });

    const result = await checkInn('3252800492');

    expect(postAsUriParameters).toHaveBeenCalledWith(apiRoutes.checkInn, {
      inn: '3252800492'
    });
    expect(result).toEqual({
      error: false,
      errorCode: ''
    });
  });
});
