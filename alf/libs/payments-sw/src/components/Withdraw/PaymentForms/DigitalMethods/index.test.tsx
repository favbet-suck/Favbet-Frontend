import type { JSX } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { DigitalMethodsForm, OnSubmitData } from './index';

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({
    children,
    ...props
  }: {
    children: JSX.Element;
    props: unknown;
  }) => <div {...props}>{children}</div>
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    isFetchingCards: false
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => ({
    payments: {
      isWithdrawalWithCentsAllowed: false
    }
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData: OnSubmitData = {
      amount: '10',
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
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue(12345),
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [1],
    default: 0,
    currency: 'EUR',
    limits: {
      max: 3000,
      min: 10
    }
  })
}));
describe('DigitalMethodsForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', () => {
    const { getByTestId } = render(
      <DigitalMethodsForm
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
        amount: '10',
        password: 'password',
        serviceId: 12345
      },
      { methods: 'mockedMethods' }
    );
  });
});
