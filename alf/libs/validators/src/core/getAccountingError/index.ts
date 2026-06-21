import { GetAccountingErrorFunction } from './types';

const getAccountingError: GetAccountingErrorFunction = (errorCode) =>
  errorCode ? `accountingMessages.accounting_error_${errorCode}` : '';

export default getAccountingError;
