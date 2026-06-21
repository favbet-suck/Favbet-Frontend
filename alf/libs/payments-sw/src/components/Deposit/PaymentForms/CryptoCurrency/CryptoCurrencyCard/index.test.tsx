import { fireEvent, render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useGetDepositCryptoAddress } from '../../../../../hooks';
import { usePaymentMode } from '../../../../../hooks/usePaymentMode';
import {
  useGetPaymentMethod,
  useGetPaymentService
} from '../../../../../store';
import CryptoCurrencyCard from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: object) => <div {...props}>Icon</div>
}));

jest.mock('../../../../../hooks', () => ({
  useGetDepositCryptoAddress: jest.fn()
}));

jest.mock('../../../../../hooks/usePaymentMode', () => ({
  usePaymentMode: jest.fn()
}));

jest.mock('../../../../../store', () => ({
  useGetPaymentMethod: jest.fn(),
  useGetPaymentService: jest.fn()
}));

jest.mock('./CryptoCurrencyInfo', () => (props: object) => (
  <div data-testid="CryptoCurrencyInfo" {...props}>
    CryptoCurrencyInfo
  </div>
));
jest.mock('./CryptoCurrencyInfoMobile', () => (props: object) => (
  <div {...props}>CryptoCurrencyInfoMobile</div>
));
jest.mock('./CryptoCurrencyForm', () => (props: object) => (
  <div {...props}>CryptoCurrencyForm</div>
));

describe('CryptoCurrencyCard', () => {
  const mockHandleExpand = jest.fn();

  it('renders correctly on desktop', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useGetDepositCryptoAddress as jest.Mock).mockReturnValue({
      address: 'some-address',
      tag: 'some-tag'
    });
    (useGetPaymentService as jest.Mock).mockReturnValue({ hasBonus: true });
    (useGetPaymentMethod as jest.Mock).mockReturnValue({ hasBonus: false });
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: false,
      isPaymentServiceMode: true
    });

    const { container } = render(
      <CryptoCurrencyCard
        currency="BTC"
        handleExpand={mockHandleExpand}
        fiatCurrency="USD"
        active={true}
        limits={{ minAmount: 0 }}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('renders correctly on mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false
    });
    (useGetDepositCryptoAddress as jest.Mock).mockReturnValue({
      address: 'some-address',
      tag: 'some-tag'
    });
    (useGetPaymentService as jest.Mock).mockReturnValue({ hasBonus: false });
    (useGetPaymentMethod as jest.Mock).mockReturnValue({ hasBonus: false });
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: false,
      isPaymentServiceMode: true
    });

    const { container } = render(
      <CryptoCurrencyCard
        currency="BTC"
        handleExpand={mockHandleExpand}
        fiatCurrency="USD"
        active={false}
        limits={{ minAmount: 0 }}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('renders nothing if no address is provided', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useGetDepositCryptoAddress as jest.Mock).mockReturnValue({
      address: '',
      tag: ''
    });
    (useGetPaymentService as jest.Mock).mockReturnValue({ hasBonus: false });
    (useGetPaymentMethod as jest.Mock).mockReturnValue({ hasBonus: false });
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: false,
      isPaymentServiceMode: true
    });

    const { container } = render(
      <CryptoCurrencyCard
        currency="BTC"
        handleExpand={mockHandleExpand}
        fiatCurrency="USD"
        active={false}
        limits={{ minAmount: 0 }}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('calls handleExpand when expand icon is clicked', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useGetDepositCryptoAddress as jest.Mock).mockReturnValue({
      address: 'some-address',
      tag: 'some-tag'
    });
    (useGetPaymentService as jest.Mock).mockReturnValue({ hasBonus: false });
    (useGetPaymentMethod as jest.Mock).mockReturnValue({ hasBonus: false });
    (usePaymentMode as jest.Mock).mockReturnValue({
      isPaymentMethodMode: false,
      isPaymentServiceMode: true
    });

    const { getByTestId } = render(
      <CryptoCurrencyCard
        currency="BTC"
        handleExpand={mockHandleExpand}
        fiatCurrency="USD"
        active={true}
        limits={{ minAmount: 0 }}
      />
    );

    const cryptoCurrencyInfoComponent = getByTestId('CryptoCurrencyInfo');
    fireEvent.click(cryptoCurrencyInfoComponent);

    expect(mockHandleExpand).toHaveBeenCalledTimes(1);
  });
});
