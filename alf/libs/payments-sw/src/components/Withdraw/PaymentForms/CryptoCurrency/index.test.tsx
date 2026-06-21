import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { CryptoCurrencyWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  currency?: string;
};

jest.mock('./CryptoCurrencyWithdrawCard', () => ({
  CryptoCurrencyWithdrawCard: ({ currency, ...props }: MockComponentProps) => (
    <div data-testId={currency} {...props} />
  )
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    cryptoCurrencies: [{ name: 'BTC' }, { name: 'ETH' }]
  })
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn()
  })
}));

describe('libs/payments-sw/src/components/Withdraw/PaymentForms/CryptoCurrency', () => {
  it('should render the crypto currency cards', () => {
    const { getByTestId } = render(
      <CryptoCurrencyWithdrawForm
        onWithdraw={jest.fn()}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );
    const expected = getByTestId('BTC');

    expect(expected).toBeInTheDocument();
  });
});
