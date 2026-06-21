import { render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import CryptoCurrencyForm from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('../CryptoAddressField', () =>
  jest.fn((props: object) => <div {...props}>CryptoAddressField</div>)
);
jest.mock('../TagField', () =>
  jest.fn((props: object) => (
    <div data-testid="TagField" {...props}>
      TagField
    </div>
  ))
);
jest.mock('@namespace/bonuses', () => ({
  BonusSlider: jest.fn((props: object) => (
    <div data-testid="BonusSlider" {...props}>
      BonusSlider
    </div>
  ))
}));

describe('CryptoCurrencyForm', () => {
  it('renders correct desktop layout', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { container } = render(
      <CryptoCurrencyForm
        symbol="BTC"
        address="some-address"
        hasBonus={false}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('enders correct mobile layout', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false
    });

    const { container } = render(
      <CryptoCurrencyForm symbol="BTC" address="some-address" hasBonus={true} />
    );

    expect(container).toMatchSnapshot();
  });

  it('displays TagField when tag is provided', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { getByTestId } = render(
      <CryptoCurrencyForm
        symbol="BTC"
        address="some-address"
        tag="some-tag"
        hasBonus={true}
      />
    );

    expect(getByTestId('TagField')).toBeInTheDocument();
  });

  it('does not display TagField when no tag is provided', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { queryByTestId } = render(
      <CryptoCurrencyForm symbol="BTC" address="some-address" hasBonus={true} />
    );

    expect(queryByTestId('TagField')).not.toBeInTheDocument();
  });

  it('renders the correct message for each currency', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { getByText } = render(
      <CryptoCurrencyForm
        symbol="BTC"
        address="some-address"
        hasBonus={false}
      />
    );

    expect(getByText('crypto.deposit.info')).toBeInTheDocument();
  });

  it('renders BonusSlider when hasBonus is true', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { getByTestId } = render(
      <CryptoCurrencyForm symbol="BTC" address="some-address" hasBonus={true} />
    );

    expect(getByTestId('BonusSlider')).toBeInTheDocument();
  });

  it('does not render BonusSlider when hasBonus is false', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    const { queryByTestId } = render(
      <CryptoCurrencyForm
        symbol="BTC"
        address="some-address"
        hasBonus={false}
      />
    );

    expect(queryByTestId('BonusSlider')).not.toBeInTheDocument();
  });
});
