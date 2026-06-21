import { useContext } from 'react';
import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { paymentsActions } from '../../store';
import { useWithdraw } from './index';

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('0'),
  STORE_PROPS: {},
  paymentsActions: { WITHDRAW: jest.fn() }
}));

const mockLang = 'UA';
jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    lang: mockLang
  })
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const userId = 1368059;
const activeServiceId = 0;

describe('useWithdraw', () => {
  beforeEach(() => {
    useUserStore.setState({ id: userId });
  });
  xit('onWithdraw callback should call WITHDRAW action and pass proper parameters', async () => {
    const mockWithdrawAction = jest.fn().mockReturnValueOnce({ response: '' });
    paymentsActions.WITHDRAW = mockWithdrawAction;
    const mockOnSuccessCb = jest.fn();

    const { result } = renderHook(() => useWithdraw());

    const { onWithdraw, isFetching } = result.current;
    const withdrawData = { amount: '666' };

    await onWithdraw(withdrawData, mockOnSuccessCb);

    expect(mockWithdrawAction).toHaveBeenCalledTimes(1);
    expect(mockWithdrawAction).toHaveBeenCalledWith({
      ...withdrawData,
      amount: '666',
      serviceId: activeServiceId,
      userId,
      isNodePayments: false
    });
    expect(mockOnSuccessCb).toHaveBeenCalled();
    expect(isFetching).toBeFalsy();
  });

  xit('onWithdraw callback should call error cb in case of error', async () => {
    const mockWithdrawAction = jest.fn().mockReturnValueOnce(() => {
      // eslint-disable-next-line no-throw-literal
      throw { errorCode: 1 };
    });
    const mockOnErrorCallback = jest.fn();
    paymentsActions.WITHDRAW = mockWithdrawAction;

    const { result } = renderHook(() => useWithdraw());

    const { onWithdraw, isFetching } = result.current;

    await onWithdraw({ amount: '666' }, jest.fn(), mockOnErrorCallback);

    expect(mockWithdrawAction).toHaveBeenCalledTimes(1);
    expect(mockOnErrorCallback).toHaveBeenCalledTimes(1);
    expect(isFetching).toBeFalsy();
  });

  xit('if isNodePayments === true should convert amount value to the number', async () => {
    const mockWithdrawAction = jest.fn().mockReturnValue({ response: '' });
    const mockOnSuccessCb = jest.fn();
    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === 'SWPaymentsContext') {
        return [
          { activeServiceId },
          {
            WITHDRAW: mockWithdrawAction
          }
        ];
      }

      return [];
    });
    const { result } = renderHook(() => useWithdraw());

    const { onWithdraw } = result.current;
    const originalAmount = '123';
    const expectedAmount = 123;
    const withdrawData = { amount: originalAmount, isNodePayments: true };

    await onWithdraw(withdrawData, mockOnSuccessCb);

    expect(mockWithdrawAction).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: expectedAmount
      })
    );
  });
  it('should pass amount value as it is', () => {
    const amount = '0,001';
    const expected = { amount };

    const { result } = renderHook(() => useWithdraw());
    const { onWithdraw } = result.current;

    onWithdraw({ amount, isNodePayments: true });

    expect(paymentsActions.WITHDRAW).toHaveBeenCalledWith(
      expect.objectContaining(expected)
    );
  });
});
