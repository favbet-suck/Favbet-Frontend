import { renderHook } from '@testing-library/react';
import { socketSend } from '@namespace/socket';
import { useNativeDeposit } from './index';

jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({ push: jest.fn() }),
  useSearchParams: jest.fn().mockReturnValue({ popup: 'quickDeposit' })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({}),
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {
      transactionNotifications: {
        enabled: false
      }
    }
  })
}));

jest.mock('@namespace/user', () => ({}));

describe('useNativeDeposit', () => {
  it('should reject with correct errorCode when user is self excluded', async () => {
    const mockResponse = {
      data: {
        exclusion_limit: [
          {
            state: null,
            reason: null,
            period: 86400,
            active_till: 1716551263,
            active_since: 1716464863,
            advertising: false
          }
        ]
      }
    };

    socketSend.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useNativeDeposit());
    const { onDeposit } = result.current;

    await expect(onDeposit({ amount: '10' })).rejects.toEqual(
      expect.objectContaining({
        errorCode: 'accounting_error_1067'
      })
    );
  });
});
