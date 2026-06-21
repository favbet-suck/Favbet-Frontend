import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { useGetPaymentService } from '../../../../store';
import CryptoCurrencyCard, {
  CryptoCurrencyCardProps
} from './CryptoCurrencyCard';
import { CryptoCurrencyDepositForm } from './index';

jest.mock('../../../../store', () => ({
  useGetPaymentService: jest.fn()
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('./CryptoCurrencyCard', () => ({
  __esModule: true,
  default: jest.fn(
    ({ currency, handleExpand, active }: CryptoCurrencyCardProps) => (
      <div
        onClick={() => handleExpand()}
        data-testid={`crypto-card-${currency}`}
      >
        {currency} - {active ? 'Active' : 'Inactive'}
      </div>
    )
  )
}));

describe('CryptoCurrencyDepositForm', () => {
  const mockUseGetPaymentService = useGetPaymentService as jest.Mock;
  const mockCryptoCurrencies = [
    {
      max: 100000,
      min: 0,
      minAmount: 3,
      name: 'USDTT',
      tagRequired: false
    },
    {
      max: 100000,
      min: 0,
      minAmount: 0.002,
      name: 'ETH',
      tagRequired: false
    }
  ];
  const mockFiatCurrency = 'USD';

  it('renders CryptoCurrencyCard for each cryptoCurrency', () => {
    mockUseGetPaymentService.mockReturnValue({
      currency: mockFiatCurrency,
      cryptoCurrencies: mockCryptoCurrencies
    });

    render(<CryptoCurrencyDepositForm />);

    expect(CryptoCurrencyCard).toHaveBeenCalledTimes(2);

    expect(CryptoCurrencyCard).toHaveBeenNthCalledWith(
      1,
      {
        active: false,
        currency: 'USDTT',
        fiatCurrency: 'USD',
        handleExpand: expect.any(Function),
        limits: {
          max: 100000,
          min: 0,
          minAmount: 3,
          name: 'USDTT',
          tagRequired: false
        }
      },
      undefined
    );

    expect(CryptoCurrencyCard).toHaveBeenNthCalledWith(
      2,
      {
        active: false,
        currency: 'ETH',
        fiatCurrency: 'USD',
        handleExpand: expect.any(Function),
        limits: {
          max: 100000,
          min: 0,
          minAmount: 0.002,
          name: 'ETH',
          tagRequired: false
        }
      },
      undefined
    );
  });

  it('renders PaymentFormWrapper with correct props', () => {
    mockUseGetPaymentService.mockReturnValue({
      currency: mockFiatCurrency,
      cryptoCurrencies: mockCryptoCurrencies
    });

    render(<CryptoCurrencyDepositForm />);

    expect(PaymentFormWrapper).toHaveBeenCalledWith(
      {
        customInfoMessage: 'web.personalOffice.balance.sw.deposit.crypto_info',
        isCrypto: true,
        isFullWidthMessage: true,
        children: expect.anything()
      },
      undefined
    );
  });
});
