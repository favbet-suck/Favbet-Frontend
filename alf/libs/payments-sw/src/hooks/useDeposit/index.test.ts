import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { V2_TRANSACTION_ENDPOINT_SIDS } from '../../constants';
import { paymentsActions } from '../../store';
import { useDeposit } from './index';

jest.mock('@namespace/helpers', () => ({
  SESSION_STORAGE_KEYS: {},
  setSessionStorageValue: jest.fn(),
  getSessionStorageValue: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/analytics', () => ({
  callGtmEvent: jest.fn(),
  GTM_EVENT: {},
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn())
}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    depositResult: '/depositResult',
    successfulDeposit: '/successfulDeposit',
    unsuccessfulDeposit: '/unsuccessfulDeposit'
  }),
  useOtherSettings: () => ({
    isEnableDepositSourceURL: false,
    payments: { transactionNotifications: { enabled: false } }
  })
}));

jest.mock('@namespace/ab-test', () => ({
  useFETest: jest.fn().mockReturnValue('variant-b'),
  FE_TESTS_VARIANTS: {}
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    language: 'en'
  }),
  useLocation: jest.fn().mockReturnValue({
    search: ''
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({
    replace: jest.fn()
  }),
  useNavigate: jest.fn().mockReturnValue(jest.fn()),
  useSearchParams: jest.fn().mockReturnValue({
    popup: 'quickDeposit'
  })
}));

let mockErrorNotification: jest.Mock;
jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      errorNotification: mockErrorNotification,
      successNotification: jest.fn()
    }))
  };
});

jest.mock('../useNativeDeposit', () => ({
  useNativeDeposit: () => ({
    onDeposit: jest.fn()
  })
}));

jest.mock('../../utils', () => {
  return {
    formatErrorMessage: jest.fn((value) => value),
    formatSuccessMessage: jest.fn((_, value) => value)
  };
});

jest.mock('@namespace/user', () => ({
  useGetCurrentCurrency: jest.fn().mockReturnValue('UAH')
}));

const mockUsePaymentsStore = jest.fn();
jest.mock('../../store', () => ({
  paymentsActions: {
    DEPOSIT: jest.fn(),
    SET_DEPOSIT_RESULT: jest.fn()
  },
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  },
  usePaymentsStore: jest.fn((selector) => mockUsePaymentsStore(selector))
}));

jest.mock('../useGetRecommendedDepositAmount', () => ({
  useGetRecommendedDepositAmount: jest.fn().mockReturnValue({
    getRecommendedDepositAmount: jest.fn()
  })
}));

jest.mock('../useIsCurrencyUahAndNotVipUser', () => ({
  useIsCurrencyUahAndNotVipUser: jest.fn().mockReturnValue(false)
}));

jest.mock('../useLastDepositAmount', () => ({
  useLastDepositAmount: jest.fn().mockReturnValue({
    updateLastDepAmount: jest.fn()
  })
}));

jest.mock('../useLogDepositAnalytics', () => ({
  useLogDepositAnalytics: jest.fn().mockReturnValue(jest.fn())
}));

const userId = 1368059;

describe('useDeposit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUsePaymentsStore.mockReturnValue(1);

    useUserStore.setState({ id: userId });
  });

  it('should use positive flow in case of successful deposit', async () => {
    const { result } = renderHook(() => useDeposit());
    const { onDeposit } = result.current;

    await onDeposit({});

    expect(paymentsActions.DEPOSIT).toHaveBeenCalledTimes(1);
  });

  it('should call DEPOSIT with screenHeight and screenWidth values if provided to onDeposit', async () => {
    const { result } = renderHook(() => useDeposit());
    const { onDeposit } = result.current;

    const payload = {
      screenHeight: 100,
      screenWidth: 200
    };
    const expectedParams = expect.objectContaining({
      screenHeight: 100,
      screenWidth: 200,
      userId,
      serviceId: 1,
      lang: 'en'
    });

    await onDeposit(payload, 'success');

    expect(paymentsActions.DEPOSIT).toHaveBeenCalledWith(expectedParams);
  });

  it('should use negative flow in case of error', async () => {
    (paymentsActions.DEPOSIT as jest.Mock).mockRejectedValue({ errorCode: 1 });

    const { result } = renderHook(() => useDeposit());
    const { onDeposit } = result.current;

    await onDeposit({}, 'success');

    expect(mockErrorNotification).toHaveBeenCalledTimes(1);
  });

  it('should call DEPOSIT with v2 endpoint config for serviceIds in V2_TRANSACTION_ENDPOINT_SIDS', async () => {
    const serviceId = V2_TRANSACTION_ENDPOINT_SIDS[0];

    mockUsePaymentsStore.mockReturnValue(serviceId);

    const { result } = renderHook(() => useDeposit());
    const { onDeposit } = result.current;

    await onDeposit({});

    expect(paymentsActions.DEPOSIT).toHaveBeenCalledWith(
      expect.objectContaining({
        version: 'v2',
        isNodePayments: true,
        userId,
        serviceId,
        lang: 'en'
      })
    );
  });

  it('should call DEPOSIT without v2 endpoint config for serviceIds not in V2_TRANSACTION_ENDPOINT_SIDS', async () => {
    const { result } = renderHook(() => useDeposit());
    const { onDeposit } = result.current;

    await onDeposit({});

    expect(paymentsActions.DEPOSIT).not.toHaveBeenCalledWith(
      expect.objectContaining({
        version: 'v2',
        isNodePayments: true
      })
    );
  });
});
