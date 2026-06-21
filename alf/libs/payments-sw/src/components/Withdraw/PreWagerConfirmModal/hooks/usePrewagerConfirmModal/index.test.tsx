import { act, renderHook } from '@testing-library/react';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { usePrewagerConfirmModal } from '.';

jest.mock('@namespace/bonuses', () => ({
  useActiveBsWithdrawBonus: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  getPreWagerBalance: jest.fn()
}));

describe('usePrewagerConfirmModal', () => {
  it('should initialize with correct default values', () => {
    (useActiveBsWithdrawBonus as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() => usePrewagerConfirmModal());

    expect(result.current.isModalVisible).toEqual(false);
    expect(result.current.shouldShowModal).toEqual(false);
  });

  it('should show modal when preWagerWallet and activeWagerBonus exist and are not empty', () => {
    (useActiveBsWithdrawBonus as jest.Mock).mockReturnValue([{ id: 'bonus1' }]);

    const { result } = renderHook(() => usePrewagerConfirmModal());

    expect(result.current.shouldShowModal).toEqual(true);
  });

  it('should hide modal when cancel is confirmed', () => {
    (useActiveBsWithdrawBonus as jest.Mock).mockReturnValue([{ id: 'bonus1' }]);

    const { result } = renderHook(() => usePrewagerConfirmModal());

    act(() => {
      result.current.confirmPrewagerCancel();
    });

    expect(result.current.shouldShowModal).toEqual(false);
    expect(result.current.isModalVisible).toEqual(false);
  });

  it('should call callback function when cancel is confirmed', () => {
    (useActiveBsWithdrawBonus as jest.Mock).mockReturnValue([{ id: 'bonus1' }]);

    const { result } = renderHook(() => usePrewagerConfirmModal());
    const mockCallback = jest.fn();

    act(() => {
      result.current.confirmPrewagerCancel(mockCallback);
    });

    expect(mockCallback).toHaveBeenCalled();
  });
});
