import { checkIban } from '../../api/checkIban';
import ibanValidation from './index';

jest.mock('../../api/checkIban', () => ({
  checkIban: jest.fn(() => Promise.resolve(true))
}));

const checkIbanMock = checkIban as jest.Mock;

describe('ibanValidation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call checkIban', async () => {
    const result = await ibanValidation();

    await result.validate('DE89370400440532013000');

    expect(checkIbanMock).toHaveBeenCalledTimes(1);
  });
});
