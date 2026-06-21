import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { CryptoCurrencyWithdrawCard } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: false
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react')
}));

jest.mock('./CryptoCurrencyForm', () => ({
  CryptoCurrencyForm: () => <div data-testid="regular-form" />
}));

jest.mock('./CryptoCurrencyTokenForm', () => ({
  CryptoCurrencyTokenForm: () => <div data-testid="token-form" />
}));

jest.mock('./CryptoCurrencyInfo', () => ({
  __esModule: true,
  default: () => <div data-testid="crypto-currency-info" />
}));

const baseProps = {
  currency: 'BTC',
  fiatCurrency: 'USD',
  handleExpand: jest.fn(),
  active: true,
  onWithdraw: jest.fn(),
  onAddToken: jest.fn(),
  isTokenFlow: false,
  isCreatingTransaction: false,
  shouldShowAmountCurrency: true,
  resultData: null
};

describe('libs/payments-sw/src/components/Withdraw/PaymentForms/CryptoCurrency/CryptoCurrencyWithdrawCard', () => {
  it('should render Form for non-token transactions', () => {
    const isActive = true;
    const { getByTestId } = render(
      <CryptoCurrencyWithdrawCard {...baseProps} active={isActive} />
    );
    const expected = getByTestId('regular-form');

    expect(expected).toBeInTheDocument();
  });

  it('should render TokenForm for token transactions', () => {
    const isActive = true;
    const isTokenFlow = true;
    const { getByTestId } = render(
      <CryptoCurrencyWithdrawCard
        {...baseProps}
        active={isActive}
        isTokenFlow={isTokenFlow}
      />
    );
    const expected = getByTestId('token-form');

    expect(expected).toBeInTheDocument();
  });

  it('should display Icon on mobile', () => {
    const { getByTestId } = render(
      <CryptoCurrencyWithdrawCard {...baseProps} />
    );
    const expected = getByTestId('icon');

    expect(expected).toBeInTheDocument();
  });
});
