import { act, waitFor } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications';
import { socketSend } from '@namespace/socket';
import { useCashout } from './index';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn().mockReturnValue({
    successNotification: jest.fn(),
    errorNotification: jest.fn(),
    infoNotification: jest.fn(),
    warningNotification: jest.fn(),
    customNotification: jest.fn()
  })
}));

jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn().mockImplementation(() =>
    Promise.resolve({
      data: {
        cashout_sum: 100
      }
    })
  )
}));

const mockUseNotifications = useNotifications as jest.Mock;
const mockSocketSend = socketSend as jest.Mock;

describe('@bets/useCashout', () => {
  it('should return "amount"', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });
    const result = hookResult.current.amount;
    const expected = 0;

    expect(result).toBe(expected);
  });

  it('should return "isConfirm"', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });
    const result = hookResult.current.isConfirm;

    expect(result).toBeFalsy();
  });

  it('should return "onConfirm"', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });
    const result = hookResult.current.onConfirm;
    const expected = 'function';

    expect(typeof result).toBe(expected);
  });

  it('should call "errorNotification" in "onConfirm"', async () => {
    const mockErrorNotification = jest.fn();

    mockSocketSend.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          cashout_sum: 1
        }
      })
    );

    mockUseNotifications.mockImplementationOnce(() => ({
      errorNotification: mockErrorNotification,
      successNotification: () => {},
      infoNotification: () => {},
      warningNotification: () => {},
      customNotification: () => {}
    }));

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });

    await hookResult.current.onConfirm();

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'bets.cashout.errorAmountChanged'
    );
  });

  it('should return "onCancel"', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });
    const result = hookResult.current.onCancel;
    const expected = 'function';

    expect(typeof result).toBe(expected);
  });

  it('should return false by "onProcessCashout"', async () => {
    mockSocketSend.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          cashout_sum: 1
        }
      })
    );

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });

    const result = await hookResult.current.onProcessCashout();
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return true by "onProcessCashout"', async () => {
    mockSocketSend.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          cashout_sum: 0
        }
      })
    );

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });

    const result = await hookResult.current.onProcessCashout();
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should call "errorNotification" in "onProcessCashout"', async () => {
    const error = { code: -24 };
    const mockErrorNotification = jest.fn();

    mockUseNotifications.mockImplementationOnce(() => ({
      errorNotification: mockErrorNotification,
      successNotification: () => {},
      infoNotification: () => {},
      warningNotification: () => {},
      customNotification: () => {}
    }));

    mockSocketSend.mockImplementationOnce(() => Promise.reject(error));

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });

    await hookResult.current.onProcessCashout();

    expect(mockErrorNotification).toHaveBeenCalledWith('bets.cashout.error');
  });

  it('should return "isProcessing"', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('12345')
    });
    const result = hookResult.current.isProcessing;

    expect(result).toBeFalsy();
  });

  it('should call "getCashoutAmount" for passed "isBetDetails" & "cardId" initially', async () => {
    const cardId = 'random-cardId';

    global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout(cardId, true)
    });

    const expected = {
      cmd: 'bets/check_cashout',
      data: {
        card_id: cardId
      }
    };

    expect(mockSocketSend).toHaveBeenCalledWith(expected);
  });

  it('should call "getCashoutAmount" for updated "cardId"', async () => {
    let cardId = 'random-cardId-1';

    const isBetDetails = true;
    const { rerender } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout(cardId, isBetDetails)
    });

    cardId = 'random-cardId-2';

    rerender();

    const expected = {
      cmd: 'bets/check_cashout',
      data: {
        card_id: cardId
      }
    };

    await waitFor(() => {
      expect(mockSocketSend).toHaveBeenNthCalledWith(2, expected);
    });
  });

  it('should call "getCashoutAmount" on "onProcessCashout" execution', async () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useCashout('randomId')
    });
    const { onProcessCashout } = hookResult.current;
    const expected = {
      cmd: 'bets/check_cashout',
      data: {
        card_id: 'randomId'
      }
    };

    act(async () => {
      await onProcessCashout();
    });

    expect(mockSocketSend).toHaveBeenNthCalledWith(1, expected);
  });
});
