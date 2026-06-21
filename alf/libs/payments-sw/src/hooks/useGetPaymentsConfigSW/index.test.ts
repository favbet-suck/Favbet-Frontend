import { renderHook } from '@testing-library/react';
import { getSessionStorageValue } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useStatuses } from '@namespace/user/src/store';
import { useGetPaymentsConfigSW } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    deposit: '/personal-office/balance/deposit',
    withdraw: '/personal-office/balance/withdraw',
    historyDeposits: '/personal-office/balance/history-deposits',
    historyWithdrawals: '/personal-office/balance/history-withdrawals'
  })
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: '/personal-office/balance/deposit'
  })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getSessionStorageValue: jest.fn().mockReturnValue('')
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useGetCurrentCurrency: jest.fn().mockReturnValue('RON'),
  useStatuses: jest.fn().mockReturnValue({
    isNeedSetupLimits: true
  })
}));

let mockUpdateSWConfig: jest.Mock;
jest.mock('../useGetPaymentConfigSWRequest', () => {
  mockUpdateSWConfig = jest.fn();

  return {
    useGetPaymentConfigSWRequest: jest.fn().mockReturnValue(mockUpdateSWConfig)
  };
});

describe('useGetPaymentsConfigSW', () => {
  it('should load initial config on mount', () => {
    renderHook(() => useGetPaymentsConfigSW());

    expect(mockUpdateSWConfig).toHaveBeenCalled();
  });

  it('should call updateSWConfig second time if pathname changes to a balance page', () => {
    const { rerender } = renderHook(() => useGetPaymentsConfigSW());

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/personal-office/balance/withdraw'
    });
    rerender();

    expect(mockUpdateSWConfig).toHaveBeenCalledTimes(2);
  });

  it('should not call updateSWConfig second time if pathname changes from one balance page to another', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValue(
      '/personal-office/balance/deposit'
    );
    const { rerender } = renderHook(() => useGetPaymentsConfigSW());

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/personal-office/balance/withdraw'
    });
    rerender();

    expect(mockUpdateSWConfig).toHaveBeenCalledTimes(1);
  });

  it('should not call updateSWConfig second time if pathname is not a balance page', () => {
    const { rerender } = renderHook(() => useGetPaymentsConfigSW());

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/some-other-page'
    });
    rerender();

    expect(mockUpdateSWConfig).toHaveBeenCalledTimes(1);
  });

  it('should not call updateSWConfig second time if isNeedSetupLimits is not defined', () => {
    (useStatuses as jest.Mock).mockReturnValue({
      isNeedSetupLimits: undefined
    });
    renderHook(() => useGetPaymentsConfigSW());

    expect(mockUpdateSWConfig).toHaveBeenCalledTimes(1);
  });
});
