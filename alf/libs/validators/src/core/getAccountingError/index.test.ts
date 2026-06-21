import getAccountingError from './index';

describe('@alf/validators/getAccountingError', () => {
  it('should return empty string with default params', () => {
    const result = getAccountingError(undefined);
    const expectResult = '';
    expect(result).toEqual(expectResult);
  });

  it('should return string error with custom message', () => {
    const errorCode = '1';
    const result = getAccountingError(errorCode);
    const expectResult = `accountingMessages.accounting_error_${errorCode}`;
    expect(result).toEqual(expectResult);
  });
});
