import { fireEvent, render, waitFor } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { PaymentFormWrapperProps } from '../../../../common/PaymentFormWrapper';
import { EmailDepositForm, OnSubmitData } from './index';

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('../../../../common/Tax');

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: PaymentFormWrapperProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({
    setFormView,
    ...props
  }: {
    setFormView: (arg: string) => void;
  }) => <button onClick={() => setFormView('secondary')} {...props} />
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: false,
    getConvertedAmount: jest.fn().mockReturnValue(['1.50'])
  })
}));

jest.mock('../../../../store', () => ({
  STORE_PROPS: {
    USER_TOKENS: 'USER_TOKENS'
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [],
    currency: 'USD',
    token: {
      required: true,
      type: 'email'
    },
    hasBonus: false,
    limits: {
      min: 10,
      max: 100
    },
    isNodePayments: false
  }),
  usePaymentsStore: jest.fn().mockReturnValue([
    { name: 'first token', paymentToken: '1' },
    { name: 'second token', paymentToken: '2' }
  ])
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData: OnSubmitData = {
      selectedToken: 'test@email.com',
      amount: '10',
      token: 'test@email.com'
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

let mockOnAddToken: jest.Mock;
jest.mock('../../../../hooks', () => {
  mockOnAddToken = jest.fn().mockResolvedValue({
    paymentToken: 'new token'
  });

  return {
    useTokens: jest.fn().mockReturnValue({
      isFetchingCards: false,
      onAddToken: mockOnAddToken
    }),
    useInitialDepositAmount: jest.fn().mockReturnValue(100)
  };
});

describe('EmailDepositForm', () => {
  const onDeposit = jest.fn();
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;

  it('should call onDeposit after click on submit button', () => {
    const { getByTestId } = render(
      <EmailDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(onDeposit).toHaveBeenCalledWith({
      amount: '10',
      paymentToken: 'test@email.com',
      isNodePayments: false
    });
  });

  it('should onAddToken when tokenValue is not defined', async () => {
    (FormBuilder as jest.Mock).mockImplementationOnce(({ onSubmit }) => {
      const mockSubmitData: OnSubmitData = {
        amount: '10',
        token: '1'
      };
      return (
        <button
          data-testid="submit-button"
          onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
        >
          Submit
        </button>
      );
    });

    const { getByTestId } = render(
      <EmailDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnAddToken).toHaveBeenCalledTimes(1);
    });
  });
});
