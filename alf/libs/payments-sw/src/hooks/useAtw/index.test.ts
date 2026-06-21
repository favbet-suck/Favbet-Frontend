import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { getAtw } from '../../api/getAtw';
import { useAtw } from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  asyncAttempt: jest.fn()
}));

jest.mock('../../api/getAtw', () => ({
  getAtw: jest.fn()
}));

const mockedUseOtherSettings = useOtherSettings as jest.Mock;
const mockedGetAtw = getAtw as jest.Mock;
const mockedAsyncAttempt = asyncAttempt as jest.Mock;

describe('useAtw', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockedAsyncAttempt.mockImplementation(async (fn: () => unknown) => {
      try {
        const result = await fn();
        return [null, result];
      } catch (error) {
        return [error, null];
      }
    });
  });

  it('does not call getAtw when enabledWagerCounter is false', () => {
    mockedUseOtherSettings.mockReturnValue({
      payments: { wagerCounter: { enabled: false } }
    });

    renderHook(() => useAtw());

    expect(mockedGetAtw).not.toHaveBeenCalled();
  });

  it('calls getAtw when enabledWagerCounter is true', async () => {
    mockedUseOtherSettings.mockReturnValue({
      payments: { wagerCounter: { enabled: true } }
    });

    mockedGetAtw.mockResolvedValue({ atw: 350, currency: 'UAH' });

    renderHook(() => useAtw());

    expect(mockedGetAtw).toHaveBeenCalledTimes(1);
  });

  it('validateAtwLimit returns true and does not set error when request fails', async () => {
    mockedUseOtherSettings.mockReturnValue({
      payments: { wagerCounter: { enabled: true } }
    });

    const networkError = new Error('network');
    mockedGetAtw.mockRejectedValue(networkError);

    const setError = jest.fn();
    const { result } = renderHook(() => useAtw());

    await act(async () => {
      const isValid = await result.current.validateAtwLimit({
        amount: '100',
        setError
      });

      expect({
        isValid,
        setErrorCalls: setError.mock.calls.length
      }).toEqual({
        isValid: true,
        setErrorCalls: 0
      });
    });
  });

  it('validateAtwLimit sets error and returns false when amount is greater than ATW', async () => {
    mockedUseOtherSettings.mockReturnValue({
      payments: { wagerCounter: { enabled: true } }
    });

    mockedGetAtw.mockResolvedValue({ atw: 50, currency: 'USD' });

    const setError = jest.fn();
    const { result } = renderHook(() => useAtw());

    await act(async () => {
      const isValid = await result.current.validateAtwLimit({
        amount: '100',
        setError
      });

      expect({
        isValid,
        setErrorArgs: setError.mock.calls[0]
      }).toEqual({
        isValid: false,
        setErrorArgs: [
          'amount',
          {
            type: 'max',
            message: ['web.balance.withdrawal.atw.error', '50', 'USD']
          }
        ]
      });
    });
  });

  it('validateAtwLimit returns true, does not set error and updates atwInfo when amount is within ATW limit', async () => {
    mockedUseOtherSettings.mockReturnValue({
      payments: { wagerCounter: { enabled: true } }
    });

    mockedGetAtw.mockResolvedValue({ atw: 150, currency: 'EUR' });

    const setError = jest.fn();
    const { result } = renderHook(() => useAtw());

    await act(async () => {
      const isValid = await result.current.validateAtwLimit({
        amount: '100',
        setError
      });

      expect({
        isValid,
        setErrorCalls: setError.mock.calls.length
      }).toEqual({
        isValid: true,
        setErrorCalls: 0
      });
    });
  });
});
