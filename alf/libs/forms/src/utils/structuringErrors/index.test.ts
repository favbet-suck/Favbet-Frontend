import getAccountingError from '@alf/validators/src/core/getAccountingError';
import { FORM_ERRORS_TYPES } from '../../constants';
import {
  createFieldErrors,
  createGlobalError,
  isGlobalError,
  structuringErrors
} from './index';

describe('structuringErrors', () => {
  it('should return a global error with customErrorMessage if customErrorMessage is provided', () => {
    const response = { error: 'yes', errorCode: '001' };
    const textPrefix = 'accountingMessages.';
    const customErrorMessage = 'Custom message';

    const result = structuringErrors(response, textPrefix, customErrorMessage);
    const expected = [
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: true,
        errorCode: '001',
        message: customErrorMessage
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should use textPrefix when customErrorMessage is not provided', () => {
    const response = { error: 'yes', errorCode: '001' };
    const textPrefix = 'error.';

    const result = structuringErrors(response, textPrefix);
    const expected = [
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: true,
        errorCode: '001',
        message: 'error.001'
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should return errors for each key in response if errorCode exists', () => {
    const response = {
      field1: { error: 'yes', errorCode: '001' },
      field2: { error: 'no', errorCode: '' }
    };

    const result = structuringErrors(response, 'error.');
    const expected = [
      {
        key: 'field1',
        error: true,
        errorCode: '001',
        message: 'accountingMessages.accounting_error_001',
        value: ''
      },
      {
        key: 'field2',
        error: false,
        errorCode: '',
        message: '',
        value: ''
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should return an empty array if response has no errors', () => {
    const response = {};
    const result = structuringErrors(response, 'Error: ');

    expect(result).toEqual([]);
  });
});

describe('createGlobalError', () => {
  it('should return a global error with customErrorMessage when provided', () => {
    const response = { error: 'yes', errorCode: '001' };
    const textPrefix = 'somePrefix.';
    const customErrorMessage = 'Custom Error Message';

    const result = createGlobalError(response, textPrefix, customErrorMessage);
    const expected = {
      key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
      error: true,
      errorCode: '001',
      message: 'Custom Error Message'
    };

    expect(result).toEqual(expected);
  });

  it('should create default error message using textPrefix when customErrorMessage is not provided', () => {
    const response = { error: 'yes', errorCode: '404' };
    const textPrefix = 'prefix.';

    const result = createGlobalError(response, textPrefix);
    const expected = {
      key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
      error: true,
      errorCode: '404',
      message: 'prefix.404'
    };

    expect(result).toEqual(expected);
  });

  it('should correctly flag an error using response.status when response.error is absent', () => {
    const response = { status: 'error', errorCode: '123' };
    const textPrefix = 'text.';

    const result = createGlobalError(response, textPrefix);
    const expected = {
      key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
      error: true,
      errorCode: '123',
      message: 'text.123'
    };

    expect(result).toEqual(expected);
  });

  it('should handle cases where error and errorCode fields are missing or invalid', () => {
    const response = {};
    const textPrefix = 'noError.';

    const result = createGlobalError(response, textPrefix);
    const expected = {
      key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
      error: false,
      errorCode: undefined,
      message: 'noError.undefined'
    };

    expect(result).toEqual(expected);
  });

  it('should set error to false if both response.error and response.status indicate no error', () => {
    const response = { error: 'no', status: 'success', errorCode: '200' };
    const textPrefix = 'successCode.';

    const result = createGlobalError(response, textPrefix);
    const expected = {
      key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
      error: false,
      errorCode: '200',
      message: 'successCode.200'
    };

    expect(result).toEqual(expected);
  });
});

describe('isGlobalError', () => {
  it('should return true when response has error and errorCode', () => {
    const response = { error: 'yes', errorCode: '001' };

    const result = isGlobalError(response);

    expect(result).toEqual(true);
  });

  it('should return true when response has status and errorCode', () => {
    const response = { status: 'error', errorCode: '404' };

    const result = isGlobalError(response);

    expect(result).toEqual(true);
  });

  it('should return false when there is no errorCode', () => {
    const response = { error: 'yes', status: 'error' };

    const result = isGlobalError(response);

    expect(result).toEqual(false);
  });

  it('should return false when response is empty or missing fields', () => {
    const response = {};

    const result = isGlobalError(response);

    expect(result).toEqual(false);
  });
});

describe('createFieldErrors', () => {
  it('should return field errors for each key in the response with accurate error formats', () => {
    const response = {
      field1: { error: 'yes', errorCode: '001' },
      field2: { error: 'no', errorCode: '' }
    };

    const result = createFieldErrors(response);
    const expected = [
      {
        key: 'field1',
        errorCode: '001',
        error: true,
        message: getAccountingError('001'),
        value: ''
      },
      {
        key: 'field2',
        errorCode: '',
        error: false,
        message: getAccountingError(''),
        value: ''
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should return an empty array if the response object is empty', () => {
    const response = {};

    const result = createFieldErrors(response);

    expect(result).toEqual([]);
  });

  it('should handle fields in the response with missing or undefined error and errorCode properties', () => {
    const response = {
      field1: {},
      field2: { error: 'yes' }
    };

    const result = createFieldErrors(response);
    const expected = [
      {
        key: 'field1',
        errorCode: '',
        error: false,
        message: getAccountingError(''),
        value: ''
      },
      {
        key: 'field2',
        errorCode: '',
        error: true,
        message: getAccountingError(''),
        value: ''
      }
    ];

    expect(result).toEqual(expected);
  });

  it('should preserve value from response in each field error', () => {
    const response = {
      field1: { error: 'yes', errorCode: '001', value: 'some input' },
      field2: { error: 'no', errorCode: '002', value: 123 }
    };

    const result = createFieldErrors(response);
    const expected = [
      {
        key: 'field1',
        errorCode: '001',
        error: true,
        message: getAccountingError('001'),
        value: 'some input'
      },
      {
        key: 'field2',
        errorCode: '002',
        error: false,
        message: getAccountingError('002'),
        value: 123
      }
    ];

    expect(result).toEqual(expected);
  });
});
