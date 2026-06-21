import type { JSX } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { SafeChargeWithdrawForm } from './index';

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({
    children,
    ...props
  }: {
    children: JSX.Element;
    props: unknown;
  }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData = {
      selectedToken: 'test-token',
      amount: 10,
      password: 'password'
    };
    return (
      <button
        data-testid="submit-button"
        onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
      >
        Submit
      </button>
    );
  }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  CUSTOM_MSG_ERRORS_TYPES: {
    DOC_REQUESTED: 'DOC_REQUESTED'
  },
  DocRequestedMsg: () => <div />
}));

jest.mock('../../../../store', () => ({
  ...jest.requireActual('../../../../store'),
  usePaymentsStore: jest.fn().mockReturnValue({
    activeServiceId: 827,
    userTokens: [{ name: '123456789', paymentToken: 'token' }]
  }),
  STORE_PROPS: { USER_TOKENS: 'userTokens' },
  useGetPaymentService: jest.fn().mockReturnValue({
    name: 'Checkout',
    default: 0,
    currency: 'EUR',
    limits: {
      max: 3000,
      min: 10
    },
    isNodePayments: true
  })
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    isFetchingCards: false
  }),
  useSupportMail: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => ({
    payments: {
      isWithdrawalWithCentsAllowed: false,
      supportServiceEmail: 'support@favbet.com'
    }
  })
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: () => <div />
}));

jest.mock('../../../../utils/createWithdrawCardListOptions', () => ({
  createWithdrawCardListOptions: jest.fn(),
  WithdrawCardListOption: () => <div />
}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

describe('SafeChargeWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', () => {
    const { getByTestId } = render(
      <SafeChargeWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={resultData}
      />
    );

    const button = getByTestId('submit-button');

    fireEvent.click(button);

    expect(onWithdraw).toHaveBeenCalledWith(
      {
        amount: 10,
        isNodePayments: true,
        password: 'password',
        paymentToken: 'test-token'
      },
      { methods: 'mockedMethods' }
    );
  });
});
