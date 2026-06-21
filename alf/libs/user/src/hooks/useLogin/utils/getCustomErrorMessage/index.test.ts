import { getBlockErrorMessage } from '../../getBlockErrorMessage';
import { getCustomErrorMessage } from './index';

jest.mock('../../getBlockErrorMessage');

const tMock = jest.fn();

describe('getCustomErrorMessage', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns correct error message for pds_1435', () => {
    const error = { errorCode: 'pds_1435' };
    const result = getCustomErrorMessage(error, tMock);

    expect(result).toEqual('web.login.phone.errorwrongcredentials');
  });

  it('returns correct error message for pds_1436', () => {
    const error = { errorCode: 'pds_1436' };
    const result = getCustomErrorMessage(error, tMock);

    expect(result).toEqual('accountingmessages.accounting_error_134');
  });

  it('returns correct error message for pds_1437', () => {
    const error = { errorCode: 'pds_1437' };
    const result = getCustomErrorMessage(error, tMock);

    expect(result).toEqual('accountingmessages.accounting_error_134');
  });

  it('returns correct message for pds_1421', () => {
    const error = { errorCode: 'pds_1421' };
    const result = getCustomErrorMessage(error, tMock);

    expect(result).toEqual('login.error.1421');
  });

  it('calls getBlockErrorMessage if blockCode is present', () => {
    const error = {
      errorCode: 'some_other_code',
      data: {
        blockCode: 'BLOCK_001',
        mainAccountEmail: 'user@example.com'
      }
    };

    (getBlockErrorMessage as jest.Mock).mockReturnValue('test.error.message');

    getCustomErrorMessage(error, tMock);

    expect(getBlockErrorMessage).toHaveBeenCalledWith({
      blockCode: 'BLOCK_001',
      mainAccountEmail: 'user@example.com',
      t: tMock
    });
  });

  it('returns undefined if no errorCode and no blockCode', () => {
    const error = {};
    const result = getCustomErrorMessage(error, tMock);

    expect(result).toBeUndefined();
  });
});
