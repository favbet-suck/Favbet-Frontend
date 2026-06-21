import { render } from '@testing-library/react';
import { useGetFormattedAmount } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import CryptoCurrencyInfo from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useGetFormattedAmount: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: object) => <div {...props}>mocked Icon</div>
}));

jest.mock('../CurrencyName', () => (props: object) => (
  <div {...props}>mocked CurrencyName</div>
));

describe('CryptoCurrencyInfo', () => {
  const mockCurrency = {
    fiatCurrency: 'USD',
    symbol: 'BTC',
    minWithdraw: 0.001,
    maxWithdraw: 10,
    tagRequired: false
  };

  beforeEach(() => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    useGetFormattedAmount.mockReturnValue((amount: number) =>
      amount.toFixed(2)
    );
  });

  it('should render correct desktop layout', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { container } = render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={jest.fn()}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should render correct mobile layout', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false
    });

    const { container } = render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={jest.fn()}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
