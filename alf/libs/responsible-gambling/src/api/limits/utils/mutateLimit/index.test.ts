import { setLimits } from '../../setLimits';
import { mutateLimit } from './index';

jest.mock('../../setLimits', () => ({
  ...jest.requireActual('../../setLimits'),
  setLimits: jest.fn()
}));

describe('libs/responsible-gambling/src/api/limits/utils/mutateLimit', () => {
  const mockType = 'betLimit';
  const mockPayload = { amount: 100 };
  const mockResponse = {
    data: { maxBet: { id: 1, amount: 100, active_since: 111111 } }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call "setLimits" with correct params', async () => {
    (setLimits as jest.Mock).mockResolvedValue(mockResponse);

    await mutateLimit(mockType, mockPayload);

    const expectedParams = [
      {
        type: 'max_bet',
        amount: 100
      }
    ];

    expect(setLimits).toHaveBeenCalledWith(expectedParams);
  });
});
