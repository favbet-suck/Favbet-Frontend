import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useIsCurrencyUahAndNotVipUser } from './index';

describe('useIsCurrencyUahAndNotVipUser', () => {
  it('should return true when user is not a VIP and currency is UAH', () => {
    useUserStore.setState({
      isVipUser: false,
      activeWallet: { currency: 'UAH' },
      defaultCurrency: 'USD'
    });

    const expected = true;

    const { result } = renderHook(() => useIsCurrencyUahAndNotVipUser());

    expect(result.current).toEqual(expected);
  });

  it('should return false when user is a VIP and currency is UAH', () => {
    useUserStore.setState({
      isVipUser: true,
      activeWallet: { currency: 'UAH' },
      defaultCurrency: 'USD'
    });

    const expected = false;

    const { result } = renderHook(() => useIsCurrencyUahAndNotVipUser());

    expect(result.current).toEqual(expected);
  });

  it('should return false when user is not a VIP and currency is not UAH', () => {
    useUserStore.setState({
      isVipUser: false,
      activeWallet: { currency: 'USD' },
      defaultCurrency: 'UAH'
    });

    const expected = false;

    const { result } = renderHook(() => useIsCurrencyUahAndNotVipUser());

    expect(result.current).toEqual(expected);
  });

  it('should return true when user is not a VIP and default currency is UAH', () => {
    useUserStore.setState({
      isVipUser: false,
      activeWallet: {},
      defaultCurrency: 'UAH'
    });

    const expected = true;

    const { result } = renderHook(() => useIsCurrencyUahAndNotVipUser());

    expect(result.current).toEqual(expected);
  });

  it('should return false when user is not a VIP and neither currency nor default currency is UAH', () => {
    useUserStore.setState({
      isVipUser: false,
      activeWallet: { currency: 'USD' },
      defaultCurrency: 'EUR'
    });

    const expected = false;

    const { result } = renderHook(() => useIsCurrencyUahAndNotVipUser());

    expect(result.current).toEqual(expected);
  });
});
