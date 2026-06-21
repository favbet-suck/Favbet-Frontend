import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useGetThemeConfig } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { normalizePaymentServices } from '../../utils/normalizePaymentServices';
import { usePSDescriptions } from '../usePSDescriptions';
import { useGetPaymentConfigSWRequest } from './index';

jest.mock('@namespace/forms', () => ({
  FormBuilder: () => null
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn()
}));

jest.mock('../../utils/normalizePaymentServices', () => ({
  normalizePaymentServices: jest.fn()
}));

jest.mock('../usePSDescriptions', () => ({
  usePSDescriptions: jest.fn()
}));

let mockGetSwConfig: jest.Mock;
jest.mock('../../store', () => {
  mockGetSwConfig = jest.fn();
  return {
    paymentsActions: {
      GET_SW_CONFIG: mockGetSwConfig
    }
  };
});

let mockGetPaymentRedirectMap: jest.Mock;
const mockGetPaymentRedirectMapResponse = {};
jest.mock('../../api/getPaymentRedirectMap', () => {
  mockGetPaymentRedirectMap = jest
    .fn()
    .mockResolvedValue(mockGetPaymentRedirectMapResponse);
  return {
    getPaymentRedirectMap: mockGetPaymentRedirectMap
  };
});

describe('useGetPaymentConfigSWRequest', () => {
  beforeEach(() => {
    (useOtherSettings as jest.Mock).mockReturnValue({ crypto: {} });
    (usePSDescriptions as jest.Mock).mockReturnValue({});
    (useGetThemeConfig as jest.Mock).mockReturnValue({
      getPaymentsConfig: jest.fn().mockResolvedValue({})
    });

    useUserStore.setState({
      activeWallet: { currency: 'USD' },
      id: 123
    });
  });

  it('should call GET_SW_CONFIG with the correct body when paymentServicesDescription is not empty', async () => {
    const mockPaymentServicesDescription = { service1: 'description' };
    const mockNormalizedPaymentServices = {
      deposit: {
        ids: [],
        data: {}
      },
      withdraw: {
        ids: [],
        data: {}
      },
      sellCrypto: {},
      buyCrypto: {
        crypto: [],
        fiat: []
      }
    };

    (usePSDescriptions as jest.Mock).mockReturnValue(
      mockPaymentServicesDescription
    );
    (normalizePaymentServices as jest.Mock).mockReturnValue(
      mockNormalizedPaymentServices
    );

    const { result } = renderHook(() => useGetPaymentConfigSWRequest());

    await act(async () => {
      await result.current();
    });

    expect(mockGetSwConfig).toHaveBeenCalledWith(mockNormalizedPaymentServices);
  });

  it('should call getPaymentsConfig with the correct id when paymentServicesDescription is not empty', async () => {
    const mockPaymentServicesDescription = { service1: 'description' };
    const mockPaymentSystems = { paymentSystem1: 'details' };

    (usePSDescriptions as jest.Mock).mockReturnValue(
      mockPaymentServicesDescription
    );
    (useGetThemeConfig as jest.Mock).mockReturnValue({
      getPaymentsConfig: jest.fn().mockResolvedValue(mockPaymentSystems)
    });

    const { result } = renderHook(() => useGetPaymentConfigSWRequest());

    await act(async () => {
      await result.current();
    });

    expect(
      useGetThemeConfig('PaymentConfigSW').getPaymentsConfig
    ).toHaveBeenCalledWith(123);
  });

  it('should call normalizePaymentServices with the correct parameters', async () => {
    const mockPaymentServicesDescription = { service1: 'description' };
    const mockPaymentSystems = { paymentSystem1: 'details' };
    const mockNormalizedPaymentServices = {
      deposit: {
        ids: [],
        data: {}
      },
      withdraw: {
        ids: [],
        data: {}
      },
      sellCrypto: {},
      buyCrypto: {
        crypto: [],
        fiat: []
      }
    };
    const mockCryptoConfig = {};
    (useOtherSettings as jest.Mock).mockClear();
    (useOtherSettings as jest.Mock).mockImplementation(() => ({
      crypto: mockCryptoConfig
    }));
    (usePSDescriptions as jest.Mock).mockReturnValue(
      mockPaymentServicesDescription
    );
    (useGetThemeConfig as jest.Mock).mockReturnValue({
      getPaymentsConfig: jest.fn().mockResolvedValue(mockPaymentSystems)
    });
    (normalizePaymentServices as jest.Mock).mockReturnValue(
      mockNormalizedPaymentServices
    );
    mockGetPaymentRedirectMap.mockResolvedValue(
      mockGetPaymentRedirectMapResponse
    );

    const { result } = renderHook(() => useGetPaymentConfigSWRequest());

    await act(async () => {
      await result.current();
    });

    expect(normalizePaymentServices).toHaveBeenCalledWith(
      mockPaymentSystems,
      mockPaymentServicesDescription,
      'USD',
      mockCryptoConfig,
      mockGetPaymentRedirectMapResponse
    );
  });
});
