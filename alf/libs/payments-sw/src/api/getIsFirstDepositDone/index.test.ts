import { postAsJson, validateScheme } from '@namespace/helpers';
import { getIsFirstDepositDone } from './index';

jest.mock('@namespace/helpers', () => ({
  postAsJson: jest.fn(),
  validateScheme: jest.fn()
}));

describe('payments-sw/api/getIsFirstDepositDone', () => {
  it('should call postAsJson with correct URL and payload', async () => {
    const mockResponse = { status: 'ok', data: 'true' };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);

    const result = await getIsFirstDepositDone(31232121);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/is_first_depo',
      { user_id: 31232121 }
    );
    expect(validateScheme).toHaveBeenCalledWith(
      expect.anything(), // the Zod schema
      mockResponse,
      { name: 'getIsFirstDepositDone' }
    );
    expect(result).toBe(true);
  });

  it('should return false if data is not "true"', async () => {
    const mockResponse = { status: 'ok', data: 'false' };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);

    const result = await getIsFirstDepositDone(31232121);

    expect(result).toBe(false);
  });
});
