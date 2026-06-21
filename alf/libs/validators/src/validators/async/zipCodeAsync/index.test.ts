import { checkZip } from '../../../api';
import { zipCodeAsync } from '.';

jest.mock('../../../api', () => ({
  checkZip: jest.fn(() => Promise.resolve())
}));

const checkZipMock = checkZip as jest.Mock;

describe('zipCodeAsync', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call checkZip', async () => {
    await zipCodeAsync('12345');

    expect(checkZipMock).toHaveBeenCalledTimes(1);
    expect(checkZipMock).toHaveBeenCalledWith('12345');
  });
});
