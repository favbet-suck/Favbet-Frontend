import { useFormContext } from 'react-hook-form';
import { useI18n } from '@namespace/i18n';
import { usePaymentsStore } from '@namespace/payments-sw';
import { useProviderOptions } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('@namespace/layout');
jest.mock('@namespace/payments-sw');
jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));
jest.mock('../../common/DropdownIcon', () => ({
  DropdownIcon: () => <div />
}));

describe('useProviderOptions', () => {
  const mockT = jest.fn((key) => `translated_${key}`);
  const mockWatch = jest.fn();

  const mockProviders = [
    {
      providerId: 'moonpay',
      providerText: 'MoonPay',
      icon: 'moonpay-icon'
    },
    {
      providerId: 'alchemypay',
      providerText: 'AlchemyPay',
      icon: 'alchemypay-icon'
    }
  ];

  const mockCryptoLimits = {
    cryptoCurrency: 'BTC',
    rates: [
      {
        providerId: 'moonpay',
        cryptoAmount: '0.001',
        isInLimits: true
      },
      {
        providerId: 'alchemypay',
        cryptoAmount: '0.002',
        isInLimits: false
      }
    ]
  };

  const mockProviderAllowenceData = {
    moonpay: true,
    alchemypay: false
  };

  let renderData;

  beforeEach(() => {
    renderData = {
      getHook: () => useProviderOptions()
    };

    useI18n.mockReturnValue({ t: mockT });
    usePaymentsStore.mockReturnValue({
      paymentServices: { providers: mockProviders },
      cryptoLimits: mockCryptoLimits,
      isServiceAllowed: { providers: mockProviderAllowenceData }
    });

    useFormContext.mockReturnValue({ watch: mockWatch });
    mockWatch.mockReturnValue('moonpay');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return correct select options for allowed providers with crypto limits', () => {
    const { result } = global.renderHookWithProps(renderData);
    const { selectOptions } = result.current;

    expect(selectOptions[0]).toEqual({
      value: 'moonpay',
      title: 'MoonPay BTC 0.001',
      iconElement: expect.any(Object),
      isDisabled: false
    });
  });

  it('should return correct select options for not allowed providers', () => {
    const { result } = global.renderHookWithProps(renderData);
    const { selectOptions } = result.current;

    expect(selectOptions[1]).toEqual({
      value: 'alchemypay',
      title:
        'AlchemyPay <span>translated_web.onramp.dropdown.provider.notsupported</span>',
      iconElement: expect.any(Object),
      isDisabled: true
    });
  });

  it('should handle empty providers array', () => {
    usePaymentsStore.mockReturnValue({
      paymentServices: { providers: [] },
      cryptoLimits: mockCryptoLimits,
      isServiceAllowed: { providers: mockProviderAllowenceData }
    });

    const { result } = global.renderHookWithProps(renderData);
    const { selectOptions } = result.current;

    expect(selectOptions).toEqual([]);
  });

  it('should handle missing crypto limits rates', () => {
    usePaymentsStore.mockReturnValue({
      paymentServices: { providers: mockProviders },
      cryptoLimits: { cryptoCurrency: 'BTC' },
      isServiceAllowed: { providers: mockProviderAllowenceData }
    });

    const { result } = global.renderHookWithProps(renderData);
    const { selectOptions } = result.current;

    expect(selectOptions[0]).toEqual({
      value: 'moonpay',
      title:
        'MoonPay <span>translated_web.onramp.dropdown.provider.notsupported</span>',
      iconElement: expect.any(Object),
      isDisabled: true
    });
  });

  it('should handle provider not found in crypto limits rates', () => {
    const limitsWithoutAlchemyPay = {
      cryptoCurrency: 'BTC',
      rates: [
        {
          providerId: 'moonpay',
          cryptoAmount: '0.001',
          isInLimits: true
        }
      ]
    };

    usePaymentsStore.mockReturnValue({
      paymentServices: { providers: mockProviders },
      cryptoLimits: limitsWithoutAlchemyPay,
      isServiceAllowed: {
        providers: { ...mockProviderAllowenceData, alchemypay: true }
      }
    });

    const { result } = global.renderHookWithProps(renderData);
    const { selectOptions } = result.current;

    expect(selectOptions[1]).toEqual({
      value: 'alchemypay',
      title:
        'AlchemyPay <span>translated_web.onramp.dropdown.provider.notsupported</span>',
      iconElement: expect.any(Object),
      isDisabled: true
    });
  });
});
