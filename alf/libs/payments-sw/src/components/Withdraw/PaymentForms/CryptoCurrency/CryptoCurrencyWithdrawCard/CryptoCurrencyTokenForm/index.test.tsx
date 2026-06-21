import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { usePaymentsStore } from '../../../../../../store';
import { CryptoCurrencyTokenForm } from './index';

jest.mock('@namespace/forms', () => ({
  FormBuilder: () => null,
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {}
  })
}));

jest.mock('@namespace/common', () => ({
  useGetFormattedAmount: jest.fn().mockReturnValue(jest.fn())
}));

jest.mock('../../../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: () => <div data-testid="type-radio" />
}));

jest.mock('../../../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue([]),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({
    secretAnswerRequired: true
  })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const usePaymentsStoreMock = jest.mocked(usePaymentsStore);

const baseProps = {
  currency: {
    symbol: 'BTC',
    fiatCurrency: 'USD',
    minWithdraw: 10,
    maxWithdraw: 100,
    tagRequired: false
  },
  onWithdraw: jest.fn(),
  onAddToken: jest.fn(),
  isCreatingTransaction: false
};

describe('libs/payments-sw/src/components/Withdraw/PaymentForms/CryptoCurrency/CryptoCurrencyWithdrawCard/CryptoCurrencyTokenForm', () => {
  it('should not render PaymentFormTypeRadio in case of token list is empty', () => {
    const { queryByTestId } = render(
      <CryptoCurrencyTokenForm {...baseProps} />
    );
    const expected = queryByTestId('type-radio');

    expect(expected).not.toBeInTheDocument();
  });

  it('should render PaymentFormTypeRadio in case of user has valid token/s', () => {
    const userTokens = [
      {
        paymentTokenObject: {
          cryptoCurrency: 'BTC'
        }
      }
    ];
    usePaymentsStoreMock.mockImplementation(() => userTokens);
    const { getByTestId } = render(<CryptoCurrencyTokenForm {...baseProps} />);
    const expected = getByTestId('type-radio');

    expect(expected).toBeInTheDocument();
  });
});
