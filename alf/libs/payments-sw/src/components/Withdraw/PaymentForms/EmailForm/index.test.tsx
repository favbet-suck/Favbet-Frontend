import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { EmailWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {}
  })
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '',
      currency: ''
    }),
    convertationEnabled: true
  })
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: () => null
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        selectedToken: 'test-token',
        amount: 10,
        password: 'password'
      };
      return (
        <button data-testid="btn" onClick={() => onSubmit?.(mockSubmitData)}>
          Submit
        </button>
      );
    }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activeServiceId: 10119,
    userTokens: [{ name: 'firstCard', paymentToken: 'token' }]
  }),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({
    name: 'user',
    default: 0,
    currency: 'EUR',
    tax: 'tax'
  })
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn().mockReturnValue({}),
    isFetchingCards: false
  }),
  useSupportMail: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

describe('@payments-sw/src/components/Withdraw/PaymentForms/EmailForm', () => {
  it('should render form', () => {
    const { container } = render(
      <EmailWithdrawForm
        onWithdraw={jest.fn()}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should call onWithdraw callback', () => {
    const onWithdraw = jest.fn();
    const { getByTestId } = render(
      <EmailWithdrawForm
        onWithdraw={onWithdraw}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onWithdraw).toHaveBeenCalled();
  });
});
